import { supabase, AddressCard, AddressUsage, AddressAuditLog } from '../lib/supabaseClient';

export const addressCardService = {
  async getAllAddressCards(): Promise<AddressCard[]> {
    const { data, error } = await supabase
      .from('address_cards')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) throw error;

    const addressCardsWithUsage = await Promise.all(
      (data || []).map(async (card) => {
        const usageCount = await this.getUsageCount(card.id);
        return { ...card, usage_count: usageCount };
      })
    );

    return addressCardsWithUsage;
  },

  async getAddressCardById(id: string): Promise<AddressCard | null> {
    const { data, error } = await supabase
      .from('address_cards')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;

    if (data) {
      const usageCount = await this.getUsageCount(data.id);
      return { ...data, usage_count: usageCount };
    }

    return null;
  },

  async createAddressCard(card: Omit<AddressCard, 'id' | 'created_at' | 'updated_at' | 'usage_count'>): Promise<AddressCard> {
    const { data, error } = await supabase
      .from('address_cards')
      .insert([card])
      .select()
      .single();

    if (error) throw error;

    await this.logAudit({
      address_card_id: data.id,
      action: 'Created',
      new_values: data,
      performed_by: card.created_by || 'System',
      reason: 'New address card created'
    });

    return { ...data, usage_count: 0 };
  },

  async updateAddressCard(id: string, updates: Partial<AddressCard>): Promise<AddressCard> {
    const old = await this.getAddressCardById(id);

    const { data, error } = await supabase
      .from('address_cards')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    await this.logAudit({
      address_card_id: id,
      action: 'Updated',
      old_values: old || undefined,
      new_values: data,
      performed_by: updates.updated_by || 'System',
      reason: 'Address card updated'
    });

    const usageCount = await this.getUsageCount(data.id);
    return { ...data, usage_count: usageCount };
  },

  async deleteAddressCard(id: string, performedBy: string): Promise<void> {
    const usageCount = await this.getUsageCount(id);

    if (usageCount > 0) {
      throw new Error(`Cannot delete address card. It is currently used by ${usageCount} record(s).`);
    }

    const old = await this.getAddressCardById(id);

    const { error } = await supabase
      .from('address_cards')
      .delete()
      .eq('id', id);

    if (error) throw error;

    await this.logAudit({
      address_card_id: id,
      action: 'Deleted',
      old_values: old || undefined,
      performed_by: performedBy,
      reason: 'Address card deleted'
    });
  },

  async getUsageCount(addressCardId: string): Promise<number> {
    const { count, error } = await supabase
      .from('address_usage')
      .select('*', { count: 'exact', head: true })
      .eq('address_card_id', addressCardId)
      .is('end_date', null);

    if (error) throw error;
    return count || 0;
  },

  async getUsageDetails(addressCardId: string): Promise<AddressUsage[]> {
    const { data, error } = await supabase
      .from('address_usage')
      .select('*')
      .eq('address_card_id', addressCardId)
      .is('end_date', null)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async mergeAddressCards(
    sourceIds: string[],
    targetId: string,
    reason: string,
    performedBy: string
  ): Promise<void> {
    for (const sourceId of sourceIds) {
      if (sourceId === targetId) continue;

      const { error: updateError } = await supabase
        .from('address_usage')
        .update({ address_card_id: targetId })
        .eq('address_card_id', sourceId);

      if (updateError) throw updateError;

      const { error: deleteError } = await supabase
        .from('address_cards')
        .delete()
        .eq('id', sourceId);

      if (deleteError) throw deleteError;
    }

    await this.logAudit({
      action: 'Merged',
      merge_details: {
        source_ids: sourceIds,
        target_id: targetId
      },
      performed_by: performedBy,
      reason
    });
  },

  async detectDuplicates(): Promise<Array<{ cards: AddressCard[]; confidence: string }>> {
    const allCards = await this.getAllAddressCards();
    const duplicates: Array<{ cards: AddressCard[]; confidence: string }> = [];
    const processed = new Set<string>();

    for (let i = 0; i < allCards.length; i++) {
      if (processed.has(allCards[i].id)) continue;

      const matches: AddressCard[] = [allCards[i]];

      for (let j = i + 1; j < allCards.length; j++) {
        if (processed.has(allCards[j].id)) continue;

        const similarity = this.calculateSimilarity(allCards[i], allCards[j]);

        if (similarity > 0.8) {
          matches.push(allCards[j]);
          processed.add(allCards[j].id);
        }
      }

      if (matches.length > 1) {
        const avgSimilarity = matches.length > 1 ? 0.9 : 0;
        duplicates.push({
          cards: matches,
          confidence: avgSimilarity > 0.9 ? 'High' : avgSimilarity > 0.7 ? 'Medium' : 'Low'
        });
        processed.add(allCards[i].id);
      }
    }

    return duplicates;
  },

  calculateSimilarity(card1: AddressCard, card2: AddressCard): number {
    const normalize = (str: string) => str.toLowerCase().trim().replace(/[^a-z0-9]/g, '');

    const addr1 = normalize(card1.address_line_1);
    const addr2 = normalize(card2.address_line_1);
    const city1 = normalize(card1.city);
    const city2 = normalize(card2.city);
    const postal1 = normalize(card1.postal_code);
    const postal2 = normalize(card2.postal_code);

    let score = 0;

    if (addr1 === addr2) score += 0.5;
    else if (addr1.includes(addr2) || addr2.includes(addr1)) score += 0.3;

    if (city1 === city2) score += 0.2;
    if (postal1 === postal2) score += 0.3;

    return score;
  },

  async logAudit(log: Omit<AddressAuditLog, 'id' | 'performed_at'>): Promise<void> {
    const { error } = await supabase
      .from('address_audit_log')
      .insert([log]);

    if (error) console.error('Audit log error:', error);
  },

  async getCountryStats(): Promise<Record<string, number>> {
    const cards = await this.getAllAddressCards();
    const stats: Record<string, number> = {};

    cards.forEach(card => {
      stats[card.country] = (stats[card.country] || 0) + 1;
    });

    return stats;
  },

  async getOrphanedAddresses(): Promise<AddressCard[]> {
    const cards = await this.getAllAddressCards();
    return cards.filter(card => (card.usage_count || 0) === 0);
  },

  formatAddress(card: AddressCard): string {
    const parts = [
      card.address_line_1,
      card.address_line_2,
      card.address_line_3,
      card.address_line_4,
      card.address_line_5
    ].filter(Boolean);

    switch (card.formatting) {
      case 'postcode-city':
        return `${parts.join(', ')}, ${card.postal_code} ${card.city}`;
      case 'postcode-country':
        return `${parts.join(', ')}, ${card.postal_code} ${card.country}`;
      case 'postcode-state':
        return `${parts.join(', ')}, ${card.postal_code} ${card.state || ''}`;
      case 'city-state':
        return `${parts.join(', ')}, ${card.city}, ${card.state || ''}`;
      case 'city-postcode':
        return `${parts.join(', ')}, ${card.city} ${card.postal_code}`;
      case 'country-postcode':
        return `${parts.join(', ')}, ${card.country} ${card.postal_code}`;
      case 'state-postcode':
        return `${parts.join(', ')}, ${card.state || ''} ${card.postal_code}`;
      default:
        return `${parts.join(', ')}, ${card.city} ${card.postal_code}, ${card.country}`;
    }
  }
};
