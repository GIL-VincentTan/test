export const dashboardSummaryData = {
  clients: {
    total: 245,
    breakdown: {
      corporate: { count: 156, percentage: 64 },
      fund: { count: 45, percentage: 18 },
      trust: { count: 44, percentage: 18 }
    }
  },
  projects: {
    total: 89,
    breakdown: {
      corporate: { count: 67, percentage: 75 },
      fund: { count: 12, percentage: 14 },
      trust: { count: 10, percentage: 11 }
    }
  },
  entities: {
    total: 1247,
    breakdown: {
      corporate: { count: 856, percentage: 69 },
      fund: { count: 156, percentage: 12 },
      trust: { count: 235, percentage: 19 }
    }
  }
};

export const entityAnalytics = {
  entityTypes: [
    { name: 'Company', value: 45, color: '#3b82f6' },
    { name: 'Trust', value: 25, color: '#10b981' },
    { name: 'Partnership', value: 15, color: '#f59e0b' },
    { name: 'Foundation', value: 10, color: '#8b5cf6' },
    { name: 'Other', value: 5, color: '#6b7280' }
  ],
  entityStatus: {
    innerRing: [
      { name: 'Active', value: 76, color: '#22c55e' },
      { name: 'Closed', value: 20, color: '#ef4444' },
      { name: 'Closing', value: 4, color: '#f97316' }
    ],
    outerRing: [
      { name: 'Pending', value: 68, color: '#86efac', parentStatus: 'Active' },
      { name: 'Incor.', value: 8, color: '#4ade80', parentStatus: 'Active' },
      { name: 'Striking Off / Deregistration', value: 4, color: '#fb7185', parentStatus: 'Closed' },
      { name: 'Dissolved after', value: 5, color: '#f87171', parentStatus: 'Closed' },
      { name: 'Struct Off', value: 1, color: '#dc2626', parentStatus: 'Closed' },
      { name: 'Struck Off', value: 10, color: '#b91c1c', parentStatus: 'Closed' },
      { name: 'Transfer', value: 2, color: '#fdba74', parentStatus: 'Closing' },
      { name: 'Closing', value: 2, color: '#fb923c', parentStatus: 'Closing' }
    ]
  },
  jurisdictionTypes: [
    { name: 'BVI Companies', value: 30, color: '#3b82f6' },
    { name: 'Singapore Private Ltd', value: 25, color: '#10b981' },
    { name: 'Hong Kong Limited', value: 20, color: '#f59e0b' },
    { name: 'Cayman LLC', value: 15, color: '#8b5cf6' },
    { name: 'Other', value: 10, color: '#6b7280' }
  ],
  registeredAgents: [
    { name: 'Vistra', value: 35, color: '#3b82f6' },
    { name: 'Ocorian', value: 25, color: '#10b981' },
    { name: 'CSC', value: 20, color: '#f59e0b' },
    { name: 'Other', value: 20, color: '#6b7280' }
  ]
};

export const registrationAnalytics = {
  businessRegistration: [
    { jurisdiction: 'Singapore', count: 156 },
    { jurisdiction: 'BVI', count: 145 },
    { jurisdiction: 'Hong Kong', count: 128 },
    { jurisdiction: 'Cayman Islands', count: 67 },
    { jurisdiction: 'UK', count: 45 },
    { jurisdiction: 'Other', count: 32 }
  ],
  foreignRegistration: [
    { jurisdiction: 'USA', count: 234 },
    { jurisdiction: 'China', count: 167 },
    { jurisdiction: 'UK', count: 145 },
    { jurisdiction: 'Australia', count: 89 },
    { jurisdiction: 'Japan', count: 56 },
    { jurisdiction: 'Other', count: 78 }
  ]
};

export const clientRankings = {
  corporate: [
    { rank: 1, name: 'ABC Holdings Ltd', entities: 224, projects: 12, percentage: 18 },
    { rank: 2, name: 'Global Corp International', entities: 167, projects: 8, percentage: 13 },
    { rank: 3, name: 'Pacific Investment Group', entities: 145, projects: 10, percentage: 12 },
    { rank: 4, name: 'Meridian Business Solutions', entities: 123, projects: 7, percentage: 10 },
    { rank: 5, name: 'Atlas Enterprises', entities: 98, projects: 6, percentage: 8 }
  ],
  fund: [
    { rank: 1, name: 'Alpha Investments Fund', entities: 23, projects: 5, percentage: 15 },
    { rank: 2, name: 'Omega Capital Partners', entities: 19, projects: 4, percentage: 12 },
    { rank: 3, name: 'Summit Asset Management', entities: 16, projects: 3, percentage: 10 },
    { rank: 4, name: 'Horizon Growth Fund', entities: 12, projects: 3, percentage: 8 },
    { rank: 5, name: 'Vertex Investment Group', entities: 10, projects: 2, percentage: 6 }
  ],
  trust: [
    { rank: 1, name: 'Family Trust Co', entities: 34, projects: 7, percentage: 14 },
    { rank: 2, name: 'Heritage Trust Services', entities: 28, projects: 6, percentage: 12 },
    { rank: 3, name: 'Legacy Wealth Trust', entities: 24, projects: 5, percentage: 10 },
    { rank: 4, name: 'Sterling Trust Management', entities: 19, projects: 4, percentage: 8 },
    { rank: 5, name: 'Premier Trust Associates', entities: 16, projects: 3, percentage: 7 }
  ]
};

export const clientsData = [
  {
    id: 1,
    name: 'ABC Holdings Ltd',
    type: 'Corporate',
    entityCount: 224,
    projectCount: 12,
    status: 'Active',
    since: '2018-03-15'
  },
  {
    id: 2,
    name: 'Alpha Investments Fund',
    type: 'Fund',
    entityCount: 23,
    projectCount: 5,
    status: 'Active',
    since: '2019-07-22'
  },
  {
    id: 3,
    name: 'Family Trust Co',
    type: 'Trust',
    entityCount: 34,
    projectCount: 7,
    status: 'Active',
    since: '2017-11-10'
  },
  {
    id: 4,
    name: 'Global Corp International',
    type: 'Corporate',
    entityCount: 167,
    projectCount: 8,
    status: 'Active',
    since: '2020-01-05'
  },
  {
    id: 5,
    name: 'Omega Capital Partners',
    type: 'Fund',
    entityCount: 19,
    projectCount: 4,
    status: 'Active',
    since: '2019-09-14'
  },
  {
    id: 6,
    name: 'Heritage Trust Services',
    type: 'Trust',
    entityCount: 28,
    projectCount: 6,
    status: 'Active',
    since: '2018-05-20'
  },
  {
    id: 7,
    name: 'Pacific Investment Group',
    type: 'Corporate',
    entityCount: 145,
    projectCount: 10,
    status: 'Active',
    since: '2016-12-08'
  },
  {
    id: 8,
    name: 'Summit Asset Management',
    type: 'Fund',
    entityCount: 16,
    projectCount: 3,
    status: 'Inactive',
    since: '2021-04-18'
  },
  {
    id: 9,
    name: 'Legacy Wealth Trust',
    type: 'Trust',
    entityCount: 24,
    projectCount: 5,
    status: 'Active',
    since: '2019-02-11'
  },
  {
    id: 10,
    name: 'Meridian Business Solutions',
    type: 'Corporate',
    entityCount: 123,
    projectCount: 7,
    status: 'Active',
    since: '2017-08-30'
  }
];

export const clientDetailsData = {
  1: {
    id: 1,
    name: 'ABC Holdings Ltd',
    type: 'Corporate',
    identificationNumber: 'CH-2018-001',
    status: 'Active',
    since: '2018-03-15',
    jurisdiction: 'British Virgin Islands',
    primaryContact: 'contact@abcholdings.com',
    phone: '+1 284 555 0123',
    relationshipManager: 'Sarah Chen',
    industry: 'Financial Services',
    riskRating: 'Low',
    lastUpdated: '2024-12-15',
    totalProjects: 12,
    activeProjects: 10,
    completedProjects: 2,
    totalEntities: 224,
    activeEntities: 189,
    closingEntities: 15,
    closedEntities: 20,
    entityStatus: {
      innerRing: [
        { name: 'Active', value: 80, color: '#22c55e' },
        { name: 'Closing', value: 12, color: '#f97316' },
        { name: 'Closed', value: 8, color: '#ef4444' }
      ],
      outerRing: [
        { name: 'Active-Pending', value: 60, color: '#86efac', parentStatus: 'Active' },
        { name: 'Active-Incor.', value: 20, color: '#4ade80', parentStatus: 'Active' },
        { name: 'Closing-Processing', value: 8, color: '#fdba74', parentStatus: 'Closing' },
        { name: 'Closing', value: 4, color: '#fb923c', parentStatus: 'Closing' },
        { name: 'Closed', value: 4, color: '#dc2626', parentStatus: 'Closed' },
        { name: 'Struck Off', value: 4, color: '#b91c1c', parentStatus: 'Closed' }
      ]
    },
    masterfileTypes: [
      { name: 'Company', value: 15, color: '#991b1b' },
      { name: 'LLP', value: 5, color: '#991b1b' },
      { name: 'Trust', value: 3, color: '#991b1b' },
      { name: 'Fund', value: 2, color: '#991b1b' },
      { name: 'Others', value: 0, color: '#991b1b' }
    ],
    businessRegistration: [
      { jurisdiction: 'Cayman Islands', count: 12 },
      { jurisdiction: 'BVI', count: 8 },
      { jurisdiction: 'Hong Kong', count: 3 },
      { jurisdiction: 'Singapore', count: 1 },
      { jurisdiction: 'Others', count: 1 }
    ],
    foreignRegistration: [
      { jurisdiction: 'Cayman', count: 12 },
      { jurisdiction: 'BVI', count: 8 },
      { jurisdiction: 'Hong Kong', count: 3 },
      { jurisdiction: 'Singapore', count: 1 },
      { jurisdiction: 'Others', count: 1 }
    ],
    relatedProjects: [
      { id: 1, name: 'Asia Expansion Initiative', type: 'Corporate', entities: 45, startDate: '2024-01-15', endDate: '2025-12-31', status: 'Active', projectManager: 'Sarah Chen' },
      { id: 4, name: 'Global Merger Integration', type: 'Corporate', entities: 67, startDate: '2023-11-01', endDate: '2024-06-30', status: 'Active', projectManager: 'Michael Wong' }
    ],
    relatedEntities: [
      { id: 1, name: 'TechCorp Singapore Pte Ltd', registrationNumber: 'SG202400123', type: 'Company', jurisdiction: 'Singapore', status: 'Active', gilManaged: true, projectId: 1, projectName: 'Asia Expansion Initiative' },
      { id: 2, name: 'TechCorp HK Limited', registrationNumber: 'HK000456789', type: 'Company', jurisdiction: 'Hong Kong', status: 'Active', gilManaged: true, projectId: 1, projectName: 'Asia Expansion Initiative' },
      { id: 3, name: 'Asia Investment Trust', registrationNumber: 'KY123456', type: 'Trust', jurisdiction: 'Cayman Islands', status: 'Active', gilManaged: true, projectId: 1, projectName: 'Asia Expansion Initiative' },
      { id: 4, name: 'Malaysia Operations Sdn Bhd', registrationNumber: 'MY987654', type: 'Company', jurisdiction: 'Malaysia', status: 'Active', gilManaged: false, projectId: 1, projectName: 'Asia Expansion Initiative' },
      { id: 11, name: 'Global Tech Holdings BVI', registrationNumber: 'BVI123456', type: 'Company', jurisdiction: 'BVI', status: 'Active', gilManaged: true, projectId: 4, projectName: 'Global Merger Integration' },
      { id: 12, name: 'Merger SPV Ltd', registrationNumber: 'KY789012', type: 'Company', jurisdiction: 'Cayman Islands', status: 'Closing', gilManaged: true, projectId: 4, projectName: 'Global Merger Integration' }
    ]
  },
  2: {
    id: 2,
    name: 'Alpha Investments Fund',
    type: 'Fund',
    identificationNumber: 'AF-2019-002',
    status: 'Active',
    since: '2019-07-22',
    jurisdiction: 'Cayman Islands',
    primaryContact: 'admin@alphainvest.com',
    phone: '+1 345 555 0234',
    relationshipManager: 'Michael Wong',
    industry: 'Investment Management',
    riskRating: 'Medium',
    lastUpdated: '2024-12-14',
    totalProjects: 5,
    activeProjects: 4,
    completedProjects: 1,
    totalEntities: 23,
    activeEntities: 20,
    closingEntities: 2,
    closedEntities: 1,
    entityStatus: {
      innerRing: [
        { name: 'Active', value: 83, color: '#22c55e' },
        { name: 'Closing', value: 8, color: '#f97316' },
        { name: 'Closed', value: 9, color: '#ef4444' }
      ],
      outerRing: [
        { name: 'Active-Pending', value: 67, color: '#86efac', parentStatus: 'Active' },
        { name: 'Active-Incor.', value: 16, color: '#4ade80', parentStatus: 'Active' },
        { name: 'Closing', value: 8, color: '#fb923c', parentStatus: 'Closing' },
        { name: 'Closed', value: 9, color: '#b91c1b', parentStatus: 'Closed' }
      ]
    },
    masterfileTypes: [
      { name: 'Company', value: 5, color: '#991b1b' },
      { name: 'LLP', value: 2, color: '#991b1b' },
      { name: 'Trust', value: 3, color: '#991b1b' },
      { name: 'Fund', value: 2, color: '#991b1b' },
      { name: 'Others', value: 0, color: '#991b1b' }
    ],
    businessRegistration: [
      { jurisdiction: 'Cayman Islands', count: 7 },
      { jurisdiction: 'BVI', count: 3 },
      { jurisdiction: 'Hong Kong', count: 2 },
      { jurisdiction: 'Singapore', count: 0 },
      { jurisdiction: 'Others', count: 0 }
    ],
    foreignRegistration: [
      { jurisdiction: 'Cayman', count: 7 },
      { jurisdiction: 'BVI', count: 3 },
      { jurisdiction: 'Hong Kong', count: 2 },
      { jurisdiction: 'Singapore', count: 0 },
      { jurisdiction: 'Others', count: 0 }
    ],
    relatedProjects: [
      { id: 2, name: 'Fund Restructuring 2024', type: 'Fund', entities: 12, startDate: '2024-03-01', endDate: '2024-10-30', status: 'Active', projectManager: 'Michael Wong' },
      { id: 5, name: 'Portfolio Diversification', type: 'Fund', entities: 9, startDate: '2024-04-01', endDate: '2025-03-31', status: 'Active', projectManager: 'Lisa Wong' }
    ],
    relatedEntities: [
      { id: 5, name: 'Alpha Fund I LP', registrationNumber: 'KY111222', type: 'Fund', jurisdiction: 'Cayman Islands', status: 'Active', gilManaged: true, projectId: 2, projectName: 'Fund Restructuring 2024' },
      { id: 6, name: 'Alpha Fund II LP', registrationNumber: 'KY333444', type: 'Fund', jurisdiction: 'Cayman Islands', status: 'Active', gilManaged: true, projectId: 2, projectName: 'Fund Restructuring 2024' },
      { id: 7, name: 'Alpha GP Ltd', registrationNumber: 'KY555666', type: 'Company', jurisdiction: 'Cayman Islands', status: 'Active', gilManaged: true, projectId: 2, projectName: 'Fund Restructuring 2024' }
    ]
  },
  3: {
    id: 3,
    name: 'Family Trust Co',
    type: 'Trust',
    identificationNumber: 'FT-2017-003',
    status: 'Active',
    since: '2017-11-10',
    jurisdiction: 'Singapore',
    primaryContact: 'info@familytrust.com',
    phone: '+65 6555 0345',
    relationshipManager: 'John Smith',
    industry: 'Trust & Estate Planning',
    riskRating: 'Low',
    lastUpdated: '2024-12-13',
    totalProjects: 7,
    activeProjects: 6,
    completedProjects: 1,
    totalEntities: 34,
    activeEntities: 30,
    closingEntities: 2,
    closedEntities: 2,
    entityStatus: {
      innerRing: [
        { name: 'Active', value: 88, color: '#22c55e' },
        { name: 'Closing', value: 6, color: '#f97316' },
        { name: 'Closed', value: 6, color: '#ef4444' }
      ],
      outerRing: [
        { name: 'Active-Pending', value: 70, color: '#86efac', parentStatus: 'Active' },
        { name: 'Active-Incor.', value: 18, color: '#4ade80', parentStatus: 'Active' },
        { name: 'Closing', value: 6, color: '#fb923c', parentStatus: 'Closing' },
        { name: 'Closed', value: 6, color: '#b91c1b', parentStatus: 'Closed' }
      ]
    },
    masterfileTypes: [
      { name: 'Company', value: 8, color: '#991b1b' },
      { name: 'LLP', value: 3, color: '#991b1b' },
      { name: 'Trust', value: 15, color: '#991b1b' },
      { name: 'Fund', value: 5, color: '#991b1b' },
      { name: 'Others', value: 3, color: '#991b1b' }
    ],
    businessRegistration: [
      { jurisdiction: 'Cayman Islands', count: 10 },
      { jurisdiction: 'BVI', count: 8 },
      { jurisdiction: 'Hong Kong', count: 5 },
      { jurisdiction: 'Singapore', count: 8 },
      { jurisdiction: 'Others', count: 3 }
    ],
    foreignRegistration: [
      { jurisdiction: 'Cayman', count: 10 },
      { jurisdiction: 'BVI', count: 8 },
      { jurisdiction: 'Hong Kong', count: 5 },
      { jurisdiction: 'Singapore', count: 8 },
      { jurisdiction: 'Others', count: 3 }
    ],
    relatedProjects: [
      { id: 3, name: 'Estate Planning Setup', type: 'Trust', entities: 8, startDate: '2024-02-10', endDate: '2024-08-15', status: 'Active', projectManager: 'John Smith' },
      { id: 9, name: 'Multi-Generational Trust', type: 'Trust', entities: 11, startDate: '2024-01-05', endDate: '2025-01-04', status: 'Active', projectManager: 'Emma Wilson' }
    ],
    relatedEntities: [
      { id: 21, name: 'Smith Family Trust', registrationNumber: 'SG-TR-001', type: 'Trust', jurisdiction: 'Singapore', status: 'Active', gilManaged: true, projectId: 3, projectName: 'Estate Planning Setup' },
      { id: 22, name: 'Anderson Family Trust', registrationNumber: 'KY-TR-002', type: 'Trust', jurisdiction: 'Cayman Islands', status: 'Active', gilManaged: true, projectId: 3, projectName: 'Estate Planning Setup' },
      { id: 23, name: 'Legacy Holdings Ltd', registrationNumber: 'BVI-TR-003', type: 'Company', jurisdiction: 'BVI', status: 'Active', gilManaged: true, projectId: 9, projectName: 'Multi-Generational Trust' }
    ]
  }
};

export const projectDetailsData = {
  1: {
    id: 1,
    name: 'Asia Expansion Initiative',
    client: 'ABC Holdings Ltd',
    clientId: 1,
    type: 'Corporate',
    description: 'Strategic expansion project to establish corporate presence across key Asian markets including Singapore, Hong Kong, and Malaysia.',
    projectManager: 'Sarah Chen',
    startDate: '2024-01-15',
    endDate: '2025-12-31',
    status: 'Active',
    totalEntities: 25,
    activeEntities: 20,
    closingEntities: 3,
    closedEntities: 2,
    gilManaged: { total: 20, active: 16, closing: 2, closed: 2 },
    nonGilManaged: { total: 5, active: 4, closing: 1, closed: 0 },
    entityStatus: {
      innerRing: [
        { name: 'Active', value: 80, color: '#22c55e' },
        { name: 'Closing', value: 12, color: '#f97316' },
        { name: 'Closed', value: 8, color: '#ef4444' }
      ],
      outerRing: [
        { name: 'Active-Pending', value: 60, color: '#86efac', parentStatus: 'Active' },
        { name: 'Active-Incor.', value: 20, color: '#4ade80', parentStatus: 'Active' },
        { name: 'Closing-Processing', value: 8, color: '#fdba74', parentStatus: 'Closing' },
        { name: 'Closing', value: 4, color: '#fb923c', parentStatus: 'Closing' },
        { name: 'Closed', value: 4, color: '#dc2626', parentStatus: 'Closed' },
        { name: 'Struck Off', value: 4, color: '#b91c1c', parentStatus: 'Closed' }
      ]
    },
    masterfileTypes: [
      { name: 'Company', value: 15, color: '#991b1b' },
      { name: 'LLP', value: 5, color: '#991b1b' },
      { name: 'Trust', value: 3, color: '#991b1b' },
      { name: 'Fund', value: 2, color: '#991b1b' },
      { name: 'Others', value: 0, color: '#991b1b' }
    ],
    businessRegistration: [
      { jurisdiction: 'Cayman Islands', count: 12 },
      { jurisdiction: 'BVI', count: 8 },
      { jurisdiction: 'Hong Kong', count: 3 },
      { jurisdiction: 'Singapore', count: 1 },
      { jurisdiction: 'Others', count: 1 }
    ],
    foreignRegistration: [
      { jurisdiction: 'Cayman', count: 12 },
      { jurisdiction: 'BVI', count: 8 },
      { jurisdiction: 'Hong Kong', count: 3 },
      { jurisdiction: 'Singapore', count: 1 },
      { jurisdiction: 'Others', count: 1 }
    ],
    relatedEntities: [
      { id: 1, name: 'TechCorp Singapore Pte Ltd', registrationNumber: 'SG202400123', type: 'Company', jurisdiction: 'Singapore', status: 'Active', gilManaged: true },
      { id: 2, name: 'TechCorp HK Limited', registrationNumber: 'HK000456789', type: 'Company', jurisdiction: 'Hong Kong', status: 'Active', gilManaged: true },
      { id: 3, name: 'Asia Investment Trust', registrationNumber: 'KY123456', type: 'Trust', jurisdiction: 'Cayman Islands', status: 'Active', gilManaged: true },
      { id: 4, name: 'Malaysia Operations Sdn Bhd', registrationNumber: 'MY987654', type: 'Company', jurisdiction: 'Malaysia', status: 'Active', gilManaged: false }
    ],
    relatedProjects: [
      { id: 4, name: 'Global Merger Integration', client: 'Global Corp International', relationship: 'Sister Project' },
      { id: 7, name: 'Market Entry - Europe', client: 'Pacific Investment Group', relationship: 'Related Initiative' }
    ]
  },
  2: {
    id: 2,
    name: 'Fund Restructuring 2024',
    client: 'Alpha Investments Fund',
    clientId: 2,
    type: 'Fund',
    description: 'Comprehensive restructuring of investment fund entities to optimize tax efficiency and regulatory compliance.',
    projectManager: 'Michael Wong',
    startDate: '2024-03-01',
    endDate: '2024-10-30',
    status: 'Active',
    totalEntities: 12,
    activeEntities: 10,
    closingEntities: 1,
    closedEntities: 1,
    gilManaged: { total: 10, active: 8, closing: 1, closed: 1 },
    nonGilManaged: { total: 2, active: 2, closing: 0, closed: 0 },
    entityStatus: {
      innerRing: [
        { name: 'Active', value: 83, color: '#22c55e' },
        { name: 'Closing', value: 8, color: '#f97316' },
        { name: 'Closed', value: 9, color: '#ef4444' }
      ],
      outerRing: [
        { name: 'Active-Pending', value: 67, color: '#86efac', parentStatus: 'Active' },
        { name: 'Active-Incor.', value: 16, color: '#4ade80', parentStatus: 'Active' },
        { name: 'Closing', value: 8, color: '#fb923c', parentStatus: 'Closing' },
        { name: 'Closed', value: 9, color: '#b91c1c', parentStatus: 'Closed' }
      ]
    },
    masterfileTypes: [
      { name: 'Company', value: 5, color: '#991b1b' },
      { name: 'LLP', value: 2, color: '#991b1b' },
      { name: 'Trust', value: 3, color: '#991b1b' },
      { name: 'Fund', value: 2, color: '#991b1b' },
      { name: 'Others', value: 0, color: '#991b1b' }
    ],
    businessRegistration: [
      { jurisdiction: 'Cayman Islands', count: 7 },
      { jurisdiction: 'BVI', count: 3 },
      { jurisdiction: 'Hong Kong', count: 2 },
      { jurisdiction: 'Singapore', count: 0 },
      { jurisdiction: 'Others', count: 0 }
    ],
    foreignRegistration: [
      { jurisdiction: 'Cayman', count: 7 },
      { jurisdiction: 'BVI', count: 3 },
      { jurisdiction: 'Hong Kong', count: 2 },
      { jurisdiction: 'Singapore', count: 0 },
      { jurisdiction: 'Others', count: 0 }
    ],
    relatedEntities: [
      { id: 5, name: 'Alpha Fund I LP', registrationNumber: 'KY111222', type: 'Fund', jurisdiction: 'Cayman Islands', status: 'Active', gilManaged: true },
      { id: 6, name: 'Alpha Fund II LP', registrationNumber: 'KY333444', type: 'Fund', jurisdiction: 'Cayman Islands', status: 'Active', gilManaged: true },
      { id: 7, name: 'Alpha GP Ltd', registrationNumber: 'KY555666', type: 'Company', jurisdiction: 'Cayman Islands', status: 'Active', gilManaged: true }
    ],
    relatedProjects: []
  }
};

export const projectsData = [
  {
    id: 1,
    name: 'Asia Expansion Initiative',
    client: 'ABC Holdings Ltd',
    clientId: 1,
    type: 'Corporate',
    entities: 45,
    startDate: '2024-01-15',
    endDate: '2025-12-31',
    status: 'Active'
  },
  {
    id: 2,
    name: 'Fund Restructuring 2024',
    client: 'Alpha Investments Fund',
    clientId: 2,
    type: 'Fund',
    entities: 12,
    startDate: '2024-03-01',
    endDate: '2024-10-30',
    status: 'Active'
  },
  {
    id: 3,
    name: 'Estate Planning Setup',
    client: 'Family Trust Co',
    clientId: 3,
    type: 'Trust',
    entities: 8,
    startDate: '2024-02-10',
    endDate: '2024-08-15',
    status: 'Active'
  },
  {
    id: 4,
    name: 'Global Merger Integration',
    client: 'Global Corp International',
    clientId: 4,
    type: 'Corporate',
    entities: 67,
    startDate: '2023-11-01',
    endDate: '2024-06-30',
    status: 'Active'
  },
  {
    id: 5,
    name: 'Portfolio Diversification',
    client: 'Omega Capital Partners',
    clientId: 5,
    type: 'Fund',
    entities: 9,
    startDate: '2024-04-01',
    endDate: '2025-03-31',
    status: 'Active'
  },
  {
    id: 6,
    name: 'Succession Planning',
    client: 'Heritage Trust Services',
    clientId: 6,
    type: 'Trust',
    entities: 15,
    startDate: '2023-09-15',
    endDate: '2024-09-14',
    status: 'Active'
  },
  {
    id: 7,
    name: 'Market Entry - Europe',
    client: 'Pacific Investment Group',
    clientId: 7,
    type: 'Corporate',
    entities: 34,
    startDate: '2023-07-01',
    endDate: '2024-12-31',
    status: 'Active'
  },
  {
    id: 8,
    name: 'Asset Consolidation',
    client: 'Summit Asset Management',
    clientId: 8,
    type: 'Fund',
    entities: 6,
    startDate: '2023-05-10',
    endDate: '2023-12-20',
    status: 'Completed'
  },
  {
    id: 9,
    name: 'Multi-Generational Trust',
    client: 'Legacy Wealth Trust',
    clientId: 9,
    type: 'Trust',
    entities: 11,
    startDate: '2024-01-05',
    endDate: '2025-01-04',
    status: 'Active'
  },
  {
    id: 10,
    name: 'Technology Subsidiary Launch',
    client: 'Meridian Business Solutions',
    clientId: 10,
    type: 'Corporate',
    entities: 23,
    startDate: '2023-10-01',
    endDate: '2024-05-31',
    status: 'Active'
  }
];
