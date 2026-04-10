import { supabase } from '../lib/supabaseClient';

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  department?: string;
  profile_photo_url?: string;
  user_group_id?: string;
  status: string;
  login_enabled: boolean;
  two_factor_enabled: boolean;
  last_password_change?: string;
  last_login?: string;
  created_at: string;
  updated_at: string;
}

export interface AdminGroup {
  id: string;
  group_name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface AdminGroupMember {
  id: string;
  admin_group_id: string;
  user_id: string;
  assigned_entities?: string;
  created_at: string;
}

export interface UserGroup {
  id: string;
  group_name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface UserRole {
  id: string;
  role_name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface UserGroupRole {
  id: string;
  user_group_id: string;
  user_role_id: string;
  created_at: string;
}

export interface RolePermission {
  id: string;
  user_role_id: string;
  screen_name: string;
  can_view: boolean;
  can_edit: boolean;
  can_delete: boolean;
  created_at: string;
}

export interface LookupTable {
  id: string;
  table_name: string;
  description?: string;
  user_editable: boolean;
  customized: boolean;
  where_used?: string;
  created_at: string;
  updated_at: string;
}

export interface LookupValue {
  id: string;
  lookup_table_id: string;
  code: string;
  name: string;
  status: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface RelationshipType {
  id: string;
  type_code: string;
  description: string;
  class: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface IdentityType {
  id: string;
  type_code: string;
  description: string;
  for_individuals: boolean;
  for_entities: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface EntityType {
  id: string;
  jurisdiction: string;
  type_code: string;
  description: string;
  legal_form: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const getUsers = async (): Promise<User[]> => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('first_name', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getUserById = async (id: string): Promise<User | null> => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const createUser = async (user: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> => {
  const { data, error } = await supabase
    .from('users')
    .insert([user])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateUser = async (id: string, updates: Partial<User>): Promise<User> => {
  const { data, error } = await supabase
    .from('users')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteUser = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('users')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getAdminGroups = async (): Promise<AdminGroup[]> => {
  const { data, error } = await supabase
    .from('admin_groups')
    .select('*')
    .order('group_name', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getAdminGroupMembers = async (groupId: string): Promise<AdminGroupMember[]> => {
  const { data, error } = await supabase
    .from('admin_group_members')
    .select('*')
    .eq('admin_group_id', groupId);

  if (error) throw error;
  return data || [];
};

export const getAdminGroupsByUserId = async (userId: string): Promise<AdminGroupMember[]> => {
  const { data, error } = await supabase
    .from('admin_group_members')
    .select('*')
    .eq('user_id', userId);

  if (error) throw error;
  return data || [];
};

export const getUserGroups = async (): Promise<UserGroup[]> => {
  const { data, error } = await supabase
    .from('user_groups')
    .select('*')
    .order('group_name', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getUserRoles = async (): Promise<UserRole[]> => {
  const { data, error } = await supabase
    .from('user_roles')
    .select('*')
    .order('role_name', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getUserGroupRoles = async (groupId: string): Promise<UserGroupRole[]> => {
  const { data, error } = await supabase
    .from('user_group_roles')
    .select('*')
    .eq('user_group_id', groupId);

  if (error) throw error;
  return data || [];
};

export const getRolePermissions = async (roleId: string): Promise<RolePermission[]> => {
  const { data, error } = await supabase
    .from('role_permissions')
    .select('*')
    .eq('user_role_id', roleId);

  if (error) throw error;
  return data || [];
};

export const updateRolePermissions = async (
  roleId: string,
  permissions: Omit<RolePermission, 'id' | 'user_role_id' | 'created_at'>[]
): Promise<void> => {
  const { error: deleteError } = await supabase
    .from('role_permissions')
    .delete()
    .eq('user_role_id', roleId);

  if (deleteError) throw deleteError;

  if (permissions.length > 0) {
    const { error: insertError } = await supabase
      .from('role_permissions')
      .insert(permissions.map(p => ({ ...p, user_role_id: roleId })));

    if (insertError) throw insertError;
  }
};

export const getLookupTables = async (): Promise<LookupTable[]> => {
  const { data, error } = await supabase
    .from('lookup_tables')
    .select('*')
    .order('table_name', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getLookupValues = async (tableId: string): Promise<LookupValue[]> => {
  const { data, error } = await supabase
    .from('lookup_values')
    .select('*')
    .eq('lookup_table_id', tableId)
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getLookupValuesByTableName = async (tableName: string): Promise<LookupValue[]> => {
  const { data, error } = await supabase
    .from('lookup_values')
    .select('*, lookup_tables!inner(table_name)')
    .eq('lookup_tables.table_name', tableName)
    .eq('status', 'Active')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const createLookupValue = async (value: Omit<LookupValue, 'id' | 'created_at' | 'updated_at'>): Promise<LookupValue> => {
  const { data, error } = await supabase
    .from('lookup_values')
    .insert([value])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateLookupValue = async (id: string, updates: Partial<LookupValue>): Promise<LookupValue> => {
  const { data, error } = await supabase
    .from('lookup_values')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteLookupValue = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('lookup_values')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getRelationshipTypes = async (): Promise<RelationshipType[]> => {
  const { data, error } = await supabase
    .from('relationship_types')
    .select('*')
    .order('type_code', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const createRelationshipType = async (type: Omit<RelationshipType, 'id' | 'created_at' | 'updated_at'>): Promise<RelationshipType> => {
  const { data, error } = await supabase
    .from('relationship_types')
    .insert([type])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateRelationshipType = async (id: string, updates: Partial<RelationshipType>): Promise<RelationshipType> => {
  const { data, error } = await supabase
    .from('relationship_types')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteRelationshipType = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('relationship_types')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getIdentityTypes = async (): Promise<IdentityType[]> => {
  const { data, error } = await supabase
    .from('identity_types')
    .select('*')
    .order('type_code', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const createIdentityType = async (type: Omit<IdentityType, 'id' | 'created_at' | 'updated_at'>): Promise<IdentityType> => {
  const { data, error } = await supabase
    .from('identity_types')
    .insert([type])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateIdentityType = async (id: string, updates: Partial<IdentityType>): Promise<IdentityType> => {
  const { data, error } = await supabase
    .from('identity_types')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteIdentityType = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('identity_types')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getEntityTypes = async (): Promise<EntityType[]> => {
  const { data, error } = await supabase
    .from('entity_types')
    .select('*')
    .order('jurisdiction', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const createEntityType = async (type: Omit<EntityType, 'id' | 'created_at' | 'updated_at'>): Promise<EntityType> => {
  const { data, error } = await supabase
    .from('entity_types')
    .insert([type])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateEntityType = async (id: string, updates: Partial<EntityType>): Promise<EntityType> => {
  const { data, error } = await supabase
    .from('entity_types')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteEntityType = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('entity_types')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const createAdminGroup = async (group: Omit<AdminGroup, 'id' | 'created_at' | 'updated_at'>): Promise<AdminGroup> => {
  const { data, error } = await supabase
    .from('admin_groups')
    .insert([group])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateAdminGroup = async (id: string, updates: Partial<AdminGroup>): Promise<AdminGroup> => {
  const { data, error } = await supabase
    .from('admin_groups')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteAdminGroup = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('admin_groups')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const createUserGroup = async (group: Omit<UserGroup, 'id' | 'created_at' | 'updated_at'>): Promise<UserGroup> => {
  const { data, error } = await supabase
    .from('user_groups')
    .insert([group])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateUserGroup = async (id: string, updates: Partial<UserGroup>): Promise<UserGroup> => {
  const { data, error } = await supabase
    .from('user_groups')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteUserGroup = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('user_groups')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const createUserRole = async (role: Omit<UserRole, 'id' | 'created_at' | 'updated_at'>): Promise<UserRole> => {
  const { data, error } = await supabase
    .from('user_roles')
    .insert([role])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateUserRole = async (id: string, updates: Partial<UserRole>): Promise<UserRole> => {
  const { data, error } = await supabase
    .from('user_roles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteUserRole = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('user_roles')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getLookupValueCounts = async (): Promise<Record<string, number>> => {
  const { data, error } = await supabase
    .from('lookup_values')
    .select('lookup_table_id');

  if (error) throw error;

  const counts: Record<string, number> = {};
  data?.forEach(item => {
    counts[item.lookup_table_id] = (counts[item.lookup_table_id] || 0) + 1;
  });

  return counts;
};

export const getAdminGroupMemberCounts = async (): Promise<Record<string, number>> => {
  const { data, error } = await supabase
    .from('admin_group_members')
    .select('admin_group_id');

  if (error) throw error;

  const counts: Record<string, number> = {};
  data?.forEach(item => {
    counts[item.admin_group_id] = (counts[item.admin_group_id] || 0) + 1;
  });

  return counts;
};

export const getUserGroupRoleCounts = async (): Promise<Record<string, number>> => {
  const { data, error } = await supabase
    .from('user_group_roles')
    .select('user_group_id');

  if (error) throw error;

  const counts: Record<string, number> = {};
  data?.forEach(item => {
    counts[item.user_group_id] = (counts[item.user_group_id] || 0) + 1;
  });

  return counts;
};

export const getUserGroupMemberCounts = async (): Promise<Record<string, number>> => {
  const { data, error } = await supabase
    .from('users')
    .select('user_group_id');

  if (error) throw error;

  const counts: Record<string, number> = {};
  data?.forEach(item => {
    if (item.user_group_id) {
      counts[item.user_group_id] = (counts[item.user_group_id] || 0) + 1;
    }
  });

  return counts;
};

export const getRolePermissionCounts = async (): Promise<Record<string, number>> => {
  const { data, error } = await supabase
    .from('role_permissions')
    .select('user_role_id, screen_name');

  if (error) throw error;

  const counts: Record<string, number> = {};
  data?.forEach(item => {
    counts[item.user_role_id] = (counts[item.user_role_id] || 0) + 1;
  });

  return counts;
};

export const getRoleUserGroupCounts = async (): Promise<Record<string, number>> => {
  const { data: groupRoles, error } = await supabase
    .from('user_group_roles')
    .select('user_role_id, user_group_id');

  if (error) throw error;

  const { data: userGroups, error: userError } = await supabase
    .from('user_groups')
    .select('id');

  if (userError) throw userError;

  const counts: Record<string, number> = {};

  groupRoles?.forEach(item => {
    if (!counts[item.user_role_id]) {
      counts[item.user_role_id] = 0;
    }
  });

  const roleGroupMap: Record<string, Set<string>> = {};
  groupRoles?.forEach(item => {
    if (!roleGroupMap[item.user_role_id]) {
      roleGroupMap[item.user_role_id] = new Set();
    }
    roleGroupMap[item.user_role_id].add(item.user_group_id);
  });

  Object.keys(roleGroupMap).forEach(roleId => {
    counts[roleId] = roleGroupMap[roleId].size;
  });

  return counts;
};

export const createAdminGroupMember = async (member: Omit<AdminGroupMember, 'id' | 'created_at'>): Promise<AdminGroupMember> => {
  const { data, error } = await supabase
    .from('admin_group_members')
    .insert([member])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteAdminGroupMember = async (groupId: string, userId: string): Promise<void> => {
  const { error } = await supabase
    .from('admin_group_members')
    .delete()
    .eq('admin_group_id', groupId)
    .eq('user_id', userId);

  if (error) throw error;
};

export const updateAdminGroupMembers = async (groupId: string, userIds: string[]): Promise<void> => {
  const { error: deleteError } = await supabase
    .from('admin_group_members')
    .delete()
    .eq('admin_group_id', groupId);

  if (deleteError) throw deleteError;

  if (userIds.length > 0) {
    const { error: insertError } = await supabase
      .from('admin_group_members')
      .insert(userIds.map(userId => ({ admin_group_id: groupId, user_id: userId })));

    if (insertError) throw insertError;
  }
};

export const updateUserGroupRoles = async (groupId: string, roleIds: string[]): Promise<void> => {
  const { error: deleteError } = await supabase
    .from('user_group_roles')
    .delete()
    .eq('user_group_id', groupId);

  if (deleteError) throw deleteError;

  if (roleIds.length > 0) {
    const { error: insertError } = await supabase
      .from('user_group_roles')
      .insert(roleIds.map(roleId => ({ user_group_id: groupId, user_role_id: roleId })));

    if (insertError) throw insertError;
  }
};
