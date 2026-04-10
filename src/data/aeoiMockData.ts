export interface EntityClassification {
  id: number;
  entityName: string;
  reasonForFlagging: string;
  suggestedClassification: string;
  confidenceLevel: 'High' | 'Medium' | 'Low';
  entityType: string;
  jurisdiction: string;
}

export interface MissingCertification {
  id: number;
  entityName: string;
  missingDocumentType: 'CRS' | 'FATCA' | 'Both';
  riskLevel: 'High' | 'Medium' | 'Low';
  daysOverdue: number | null;
  jurisdiction: string;
  accountType: string;
}

export interface ExpiringDocument {
  id: number;
  documentHolder: string;
  documentType: string;
  expiryDate: Date;
  daysUntilExpiry: number;
  jurisdiction: string;
  lastRenewalDate: Date;
}

export interface AEOIAlert {
  id: number;
  type: 'urgent' | 'warning' | 'info';
  message: string;
  count?: number;
  actionLink?: string;
}

export interface AEOISummary {
  entitiesRequiringAction: number;
  certificationsExpiring30Days: number;
  upcomingReportingDeadlines: number;
  fullyCompliantEntities: number;
  lastScanDate: Date;
}

export const aeoiSummary: AEOISummary = {
  entitiesRequiringAction: 3,
  certificationsExpiring30Days: 12,
  upcomingReportingDeadlines: 2,
  fullyCompliantEntities: 145,
  lastScanDate: new Date('2025-10-13T08:30:00')
};

export const entitiesRequiringClassification: EntityClassification[] = [
  {
    id: 1,
    entityName: 'Quantum Investment Holdings Ltd',
    reasonForFlagging: 'New entity - Classification required',
    suggestedClassification: 'Active NFE',
    confidenceLevel: 'High',
    entityType: 'Investment Company',
    jurisdiction: 'Cayman Islands'
  },
  {
    id: 2,
    entityName: 'Global Tech Ventures SPV',
    reasonForFlagging: 'Classification expired (3 years)',
    suggestedClassification: 'Passive NFE',
    confidenceLevel: 'Medium',
    entityType: 'Special Purpose Vehicle',
    jurisdiction: 'British Virgin Islands'
  },
  {
    id: 3,
    entityName: 'Meridian Capital Partners',
    reasonForFlagging: 'Business activity changed - Review required',
    suggestedClassification: 'Financial Institution',
    confidenceLevel: 'Low',
    entityType: 'Partnership',
    jurisdiction: 'Jersey'
  },
  {
    id: 4,
    entityName: 'Alpine Property Trust',
    reasonForFlagging: 'New entity - Classification required',
    suggestedClassification: 'Passive NFE',
    confidenceLevel: 'High',
    entityType: 'Trust',
    jurisdiction: 'Switzerland'
  },
  {
    id: 5,
    entityName: 'Pacific Trade Corporation',
    reasonForFlagging: 'Missing controlling person data',
    suggestedClassification: 'Active NFE',
    confidenceLevel: 'Medium',
    entityType: 'Corporation',
    jurisdiction: 'Hong Kong'
  }
];

export const missingSelfCertifications: MissingCertification[] = [
  {
    id: 1,
    entityName: 'Silverstone Investments Ltd',
    missingDocumentType: 'Both',
    riskLevel: 'High',
    daysOverdue: 45,
    jurisdiction: 'Luxembourg',
    accountType: 'Depository Account'
  },
  {
    id: 2,
    entityName: 'Phoenix Trading Company',
    missingDocumentType: 'CRS',
    riskLevel: 'High',
    daysOverdue: 30,
    jurisdiction: 'Malta',
    accountType: 'Custodial Account'
  },
  {
    id: 3,
    entityName: 'Northstar Capital Group',
    missingDocumentType: 'FATCA',
    riskLevel: 'Medium',
    daysOverdue: 15,
    jurisdiction: 'Guernsey',
    accountType: 'Investment Account'
  },
  {
    id: 4,
    entityName: 'Emerald Holdings Trust',
    missingDocumentType: 'CRS',
    riskLevel: 'Medium',
    daysOverdue: null,
    jurisdiction: 'Bermuda',
    accountType: 'Trust Account'
  },
  {
    id: 5,
    entityName: 'Titan Fund Management',
    missingDocumentType: 'Both',
    riskLevel: 'High',
    daysOverdue: 60,
    jurisdiction: 'Isle of Man',
    accountType: 'Custodial Account'
  },
  {
    id: 6,
    entityName: 'Horizon Properties Ltd',
    missingDocumentType: 'FATCA',
    riskLevel: 'Low',
    daysOverdue: null,
    jurisdiction: 'Gibraltar',
    accountType: 'Depository Account'
  },
  {
    id: 7,
    entityName: 'Stellar Ventures Inc',
    missingDocumentType: 'CRS',
    riskLevel: 'Medium',
    daysOverdue: 10,
    jurisdiction: 'Singapore',
    accountType: 'Investment Account'
  }
];

export const expiringDocuments: ExpiringDocument[] = [
  {
    id: 1,
    documentHolder: 'Apex Global Fund',
    documentType: 'CRS Self-Certification',
    expiryDate: new Date('2025-10-28'),
    daysUntilExpiry: 15,
    jurisdiction: 'Ireland',
    lastRenewalDate: new Date('2022-10-28')
  },
  {
    id: 2,
    documentHolder: 'Diamond Capital Trust',
    documentType: 'FATCA Form W-8BEN-E',
    expiryDate: new Date('2025-11-05'),
    daysUntilExpiry: 23,
    jurisdiction: 'Bahamas',
    lastRenewalDate: new Date('2022-11-05')
  },
  {
    id: 3,
    documentHolder: 'Omega Investment Holdings',
    documentType: 'CRS Self-Certification',
    expiryDate: new Date('2025-10-20'),
    daysUntilExpiry: 7,
    jurisdiction: 'Netherlands',
    lastRenewalDate: new Date('2022-10-20')
  },
  {
    id: 4,
    documentHolder: 'BlueSky Ventures Ltd',
    documentType: 'FATCA Form W-8BEN-E',
    expiryDate: new Date('2025-11-12'),
    daysUntilExpiry: 30,
    jurisdiction: 'Cyprus',
    lastRenewalDate: new Date('2022-11-12')
  },
  {
    id: 5,
    documentHolder: 'Cascade Property Group',
    documentType: 'CRS Self-Certification',
    expiryDate: new Date('2025-10-25'),
    daysUntilExpiry: 12,
    jurisdiction: 'Monaco',
    lastRenewalDate: new Date('2022-10-25')
  },
  {
    id: 6,
    documentHolder: 'Redwood Capital Partners',
    documentType: 'CRS Self-Certification',
    expiryDate: new Date('2025-11-08'),
    daysUntilExpiry: 26,
    jurisdiction: 'Liechtenstein',
    lastRenewalDate: new Date('2022-11-08')
  },
  {
    id: 7,
    documentHolder: 'Infinity Trading Corporation',
    documentType: 'FATCA Form W-8BEN-E',
    expiryDate: new Date('2025-11-15'),
    daysUntilExpiry: 33,
    jurisdiction: 'Dubai',
    lastRenewalDate: new Date('2022-11-15')
  },
  {
    id: 8,
    documentHolder: 'Summit Investment Fund',
    documentType: 'CRS Self-Certification',
    expiryDate: new Date('2025-10-18'),
    daysUntilExpiry: 5,
    jurisdiction: 'Guernsey',
    lastRenewalDate: new Date('2022-10-18')
  },
  {
    id: 9,
    documentHolder: 'Velocity Ventures LLC',
    documentType: 'FATCA Form W-8BEN-E',
    expiryDate: new Date('2025-11-20'),
    daysUntilExpiry: 38,
    jurisdiction: 'Delaware',
    lastRenewalDate: new Date('2022-11-20')
  },
  {
    id: 10,
    documentHolder: 'Pinnacle Holdings Trust',
    documentType: 'CRS Self-Certification',
    expiryDate: new Date('2025-10-30'),
    daysUntilExpiry: 17,
    jurisdiction: 'Luxembourg',
    lastRenewalDate: new Date('2022-10-30')
  },
  {
    id: 11,
    documentHolder: 'Nexus Capital Group',
    documentType: 'CRS Self-Certification',
    expiryDate: new Date('2025-11-02'),
    daysUntilExpiry: 20,
    jurisdiction: 'Andorra',
    lastRenewalDate: new Date('2022-11-02')
  },
  {
    id: 12,
    documentHolder: 'Vanguard Properties Inc',
    documentType: 'FATCA Form W-8BEN-E',
    expiryDate: new Date('2025-11-10'),
    daysUntilExpiry: 28,
    jurisdiction: 'Jersey',
    lastRenewalDate: new Date('2022-11-10')
  }
];

export const aeoiAlerts: AEOIAlert[] = [
  {
    id: 1,
    type: 'urgent',
    message: '3 entities have reporting due in 7 days with missing classifications',
    count: 3,
    actionLink: 'classification'
  },
  {
    id: 2,
    type: 'warning',
    message: '15 self-certifications expire next month',
    count: 15,
    actionLink: 'expiring'
  },
  {
    id: 3,
    type: 'info',
    message: '5 new entities added this month need AEOI setup',
    count: 5,
    actionLink: 'classification'
  }
];
