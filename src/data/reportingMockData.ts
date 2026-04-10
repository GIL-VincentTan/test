export const dataSourceOptions = [
  {
    id: 'entities',
    name: 'Entities',
    description: 'Corporate entities, companies, partnerships',
    fieldCount: 45,
    icon: 'Building2',
    fields: [
      { id: 'entity_name', name: 'Entity Name', type: 'text', category: 'Basic Info' },
      { id: 'registration_number', name: 'Registration Number', type: 'text', category: 'Basic Info' },
      { id: 'entity_type', name: 'Entity Type', type: 'text', category: 'Basic Info' },
      { id: 'jurisdiction', name: 'Jurisdiction', type: 'text', category: 'Basic Info' },
      { id: 'status', name: 'Status', type: 'text', category: 'Basic Info' },
      { id: 'incorporation_date', name: 'Incorporation Date', type: 'date', category: 'Dates' },
      { id: 'financial_year_end', name: 'Financial Year End', type: 'date', category: 'Financial' },
      { id: 'registered_agent', name: 'Registered Agent', type: 'text', category: 'Contact Details' },
      { id: 'registered_office', name: 'Registered Office', type: 'text', category: 'Contact Details' },
      { id: 'client_group', name: 'Client Group', type: 'text', category: 'Basic Info' },
      { id: 'project', name: 'Project', type: 'text', category: 'Basic Info' },
      { id: 'officer_count', name: 'Officer Count', type: 'number', category: 'Statistics' },
      { id: 'next_filing_date', name: 'Next Filing Date', type: 'date', category: 'Compliance' },
    ]
  },
  {
    id: 'master-files',
    name: 'Master Files',
    description: 'Individuals, companies, trusts, and other parties',
    fieldCount: 38,
    icon: 'FolderOpen',
    fields: [
      { id: 'name', name: 'Name', type: 'text', category: 'Basic Info' },
      { id: 'type', name: 'Type', type: 'text', category: 'Basic Info' },
      { id: 'identification_number', name: 'Identification Number', type: 'text', category: 'Basic Info' },
      { id: 'jurisdiction', name: 'Jurisdiction', type: 'text', category: 'Basic Info' },
      { id: 'status', name: 'Status', type: 'text', category: 'Basic Info' },
      { id: 'primary_contact', name: 'Primary Contact', type: 'text', category: 'Contact Details' },
      { id: 'last_updated', name: 'Last Updated', type: 'date', category: 'Dates' },
      { id: 'completeness_score', name: 'Completeness Score', type: 'number', category: 'Statistics' },
    ]
  },
  {
    id: 'tasks',
    name: 'Tasks',
    description: 'All system tasks and workflow items',
    fieldCount: 22,
    icon: 'CheckSquare',
    fields: [
      { id: 'task_name', name: 'Task Name', type: 'text', category: 'Basic Info' },
      { id: 'task_type', name: 'Task Type', type: 'text', category: 'Basic Info' },
      { id: 'status', name: 'Status', type: 'text', category: 'Basic Info' },
      { id: 'priority', name: 'Priority', type: 'text', category: 'Basic Info' },
      { id: 'assigned_to', name: 'Assigned To', type: 'text', category: 'Assignment' },
      { id: 'due_date', name: 'Due Date', type: 'date', category: 'Dates' },
      { id: 'created_date', name: 'Created Date', type: 'date', category: 'Dates' },
      { id: 'completed_date', name: 'Completed Date', type: 'date', category: 'Dates' },
    ]
  },
  {
    id: 'calendar',
    name: 'Calendar Events',
    description: 'Deadlines, meetings, and scheduled events',
    fieldCount: 18,
    icon: 'Calendar',
    fields: [
      { id: 'event_name', name: 'Event Name', type: 'text', category: 'Basic Info' },
      { id: 'event_type', name: 'Event Type', type: 'text', category: 'Basic Info' },
      { id: 'event_date', name: 'Event Date', type: 'date', category: 'Dates' },
      { id: 'entity', name: 'Related Entity', type: 'text', category: 'Relations' },
      { id: 'description', name: 'Description', type: 'text', category: 'Basic Info' },
    ]
  },
  {
    id: 'governance',
    name: 'Governance',
    description: 'Directors, officers, shareholders, and governance data',
    fieldCount: 32,
    icon: 'Users',
    fields: [
      { id: 'person_name', name: 'Person Name', type: 'text', category: 'Basic Info' },
      { id: 'role', name: 'Role', type: 'text', category: 'Basic Info' },
      { id: 'appointment_date', name: 'Appointment Date', type: 'date', category: 'Dates' },
      { id: 'resignation_date', name: 'Resignation Date', type: 'date', category: 'Dates' },
      { id: 'nationality', name: 'Nationality', type: 'text', category: 'Personal Details' },
    ]
  },
  {
    id: 'aeoi',
    name: 'AEOI Compliance',
    description: 'AEOI classifications, reporting, and due diligence',
    fieldCount: 28,
    icon: 'Shield',
    fields: [
      { id: 'classification', name: 'AEOI Classification', type: 'text', category: 'Classification' },
      { id: 'reporting_status', name: 'Reporting Status', type: 'text', category: 'Reporting' },
      { id: 'last_review_date', name: 'Last Review Date', type: 'date', category: 'Dates' },
      { id: 'next_review_date', name: 'Next Review Date', type: 'date', category: 'Dates' },
    ]
  },
  {
    id: 'relations',
    name: 'Relations',
    description: 'Entity relationships and connections',
    fieldCount: 15,
    icon: 'Network',
    fields: [
      { id: 'entity_from', name: 'Entity From', type: 'text', category: 'Basic Info' },
      { id: 'entity_to', name: 'Entity To', type: 'text', category: 'Basic Info' },
      { id: 'relationship_type', name: 'Relationship Type', type: 'text', category: 'Basic Info' },
      { id: 'effective_date', name: 'Effective Date', type: 'date', category: 'Dates' },
    ]
  },
  {
    id: 'addresses',
    name: 'Addresses',
    description: 'Registered and business addresses',
    fieldCount: 12,
    icon: 'MapPin',
    fields: [
      { id: 'address_type', name: 'Address Type', type: 'text', category: 'Basic Info' },
      { id: 'address_line_1', name: 'Address Line 1', type: 'text', category: 'Address Details' },
      { id: 'city', name: 'City', type: 'text', category: 'Address Details' },
      { id: 'country', name: 'Country', type: 'text', category: 'Address Details' },
    ]
  },
];

export const wordReportTemplates = [
  {
    id: 'cert-good-standing',
    name: 'Certificate of Good Standing',
    category: 'Corporate Documents',
    description: 'Formal certificate confirming entity is in good standing with all regulatory requirements',
    parameters: ['entity_code', 'report_date'],
    thumbnail: '/templates/cert-good-standing.png',
    isFavorite: false,
    complexity: 'simple'
  },
  {
    id: 'director-resolution',
    name: 'Director Resolution',
    category: 'Director Resolutions',
    description: 'Template for board resolutions on various corporate matters',
    parameters: ['entity_code', 'resolution_type', 'resolution_date', 'custom_text'],
    thumbnail: '/templates/director-resolution.png',
    isFavorite: true,
    complexity: 'intermediate'
  },
  {
    id: 'kyc-summary',
    name: 'KYC Summary Report',
    category: 'KYC Documentation',
    description: 'Comprehensive KYC summary including all verification details',
    parameters: ['master_file_code', 'report_date'],
    thumbnail: '/templates/kyc-summary.png',
    isFavorite: true,
    complexity: 'intermediate'
  },
  {
    id: 'aeoi-classification',
    name: 'AEOI Classification Report',
    category: 'AEOI Reports',
    description: 'Detailed report on AEOI classification status and supporting documentation',
    parameters: ['entity_code', 'reporting_year'],
    thumbnail: '/templates/aeoi-classification.png',
    isFavorite: false,
    complexity: 'advanced'
  },
  {
    id: 'compliance-checklist',
    name: 'Annual Compliance Checklist',
    category: 'Compliance Reports',
    description: 'Complete checklist of annual compliance requirements and current status',
    parameters: ['entity_code', 'financial_year'],
    thumbnail: '/templates/compliance-checklist.png',
    isFavorite: false,
    complexity: 'simple'
  },
  {
    id: 'shareholder-notice',
    name: 'Shareholder Notice',
    category: 'Shareholder Communications',
    description: 'Template for formal notices to shareholders for meetings or updates',
    parameters: ['entity_code', 'notice_type', 'meeting_date', 'custom_text'],
    thumbnail: '/templates/shareholder-notice.png',
    isFavorite: false,
    complexity: 'simple'
  },
  {
    id: 'agm-minutes',
    name: 'AGM Minutes',
    category: 'Meeting Minutes',
    description: 'Template for recording Annual General Meeting minutes',
    parameters: ['entity_code', 'meeting_date', 'attendees'],
    thumbnail: '/templates/agm-minutes.png',
    isFavorite: true,
    complexity: 'intermediate'
  },
  {
    id: 'appointment-letter',
    name: 'Director Appointment Letter',
    category: 'Corporate Documents',
    description: 'Formal letter confirming appointment of new director',
    parameters: ['entity_code', 'director_name', 'appointment_date'],
    thumbnail: '/templates/appointment-letter.png',
    isFavorite: false,
    complexity: 'simple'
  },
  {
    id: 'entity-structure',
    name: 'Entity Structure Report',
    category: 'Corporate Documents',
    description: 'Comprehensive report showing entity ownership and control structure',
    parameters: ['entity_code', 'report_date', 'include_chart'],
    thumbnail: '/templates/entity-structure.png',
    isFavorite: false,
    complexity: 'advanced'
  },
  {
    id: 'due-diligence-pack',
    name: 'Due Diligence Package',
    category: 'KYC Documentation',
    description: 'Complete due diligence package for third-party review',
    parameters: ['master_file_code', 'report_date', 'include_documents'],
    thumbnail: '/templates/due-diligence-pack.png',
    isFavorite: true,
    complexity: 'advanced'
  },
];

export const excelReportTemplates = [
  {
    id: 'entity-register',
    name: 'Entity Register',
    category: 'Entity Registers',
    description: 'Complete register of all entities with key information',
    parameters: ['jurisdiction_filter', 'status_filter', 'include_inactive'],
    sheets: ['Entity List', 'Summary', 'Charts'],
    thumbnail: '/templates/entity-register.png',
    isFavorite: true,
    complexity: 'simple'
  },
  {
    id: 'compliance-calendar',
    name: 'Compliance Calendar',
    category: 'Compliance Checklists',
    description: 'Year-long calendar of all compliance deadlines and requirements',
    parameters: ['financial_year', 'entity_codes'],
    sheets: ['Calendar View', 'By Entity', 'Summary'],
    thumbnail: '/templates/compliance-calendar.png',
    isFavorite: true,
    complexity: 'intermediate'
  },
  {
    id: 'director-register',
    name: 'Director Register',
    category: 'Entity Registers',
    description: 'Comprehensive register of all directors across entities',
    parameters: ['entity_filter', 'include_resigned'],
    sheets: ['Directors', 'By Entity', 'Summary'],
    thumbnail: '/templates/director-register.png',
    isFavorite: false,
    complexity: 'simple'
  },
  {
    id: 'aeoi-reporting-pack',
    name: 'AEOI Reporting Package',
    category: 'AEOI Reporting Packages',
    description: 'Complete AEOI reporting package with all required schedules',
    parameters: ['reporting_year', 'entity_codes'],
    sheets: ['Classifications', 'Reportable Accounts', 'Summary', 'Validation'],
    thumbnail: '/templates/aeoi-reporting-pack.png',
    isFavorite: true,
    complexity: 'advanced'
  },
  {
    id: 'task-summary',
    name: 'Task Summary Report',
    category: 'Task Reports',
    description: 'Summary of all tasks by status, assignee, and priority',
    parameters: ['date_range', 'assigned_to_filter', 'status_filter'],
    sheets: ['All Tasks', 'By Assignee', 'By Status', 'Overdue'],
    thumbnail: '/templates/task-summary.png',
    isFavorite: false,
    complexity: 'simple'
  },
  {
    id: 'shareholding-analysis',
    name: 'Shareholding Analysis',
    category: 'Analysis Dashboards',
    description: 'Detailed analysis of shareholding structures with charts',
    parameters: ['entity_codes', 'as_of_date'],
    sheets: ['Summary', 'Details', 'Charts', 'Changes'],
    thumbnail: '/templates/shareholding-analysis.png',
    isFavorite: false,
    complexity: 'advanced'
  },
  {
    id: 'financial-summary',
    name: 'Financial Summary',
    category: 'Financial Summaries',
    description: 'Summary of financial year ends and filing requirements',
    parameters: ['financial_year', 'jurisdiction_filter'],
    sheets: ['Summary', 'By Jurisdiction', 'Upcoming Deadlines'],
    thumbnail: '/templates/financial-summary.png',
    isFavorite: true,
    complexity: 'intermediate'
  },
  {
    id: 'master-file-export',
    name: 'Master File Complete Export',
    category: 'Entity Registers',
    description: 'Full export of all master file information',
    parameters: ['master_file_codes', 'include_relations', 'include_documents'],
    sheets: ['Master Files', 'Addresses', 'Contacts', 'Relations', 'Documents'],
    thumbnail: '/templates/master-file-export.png',
    isFavorite: false,
    complexity: 'advanced'
  },
  {
    id: 'governance-report',
    name: 'Governance Report',
    category: 'Analysis Dashboards',
    description: 'Comprehensive governance analysis across all entities',
    parameters: ['entity_filter', 'include_historical'],
    sheets: ['Current Officers', 'Changes', 'Summary', 'Statistics'],
    thumbnail: '/templates/governance-report.png',
    isFavorite: false,
    complexity: 'intermediate'
  },
  {
    id: 'deadline-tracker',
    name: 'Deadline Tracker',
    category: 'Compliance Checklists',
    description: 'Comprehensive tracker of all upcoming deadlines',
    parameters: ['date_range', 'entity_filter', 'deadline_type'],
    sheets: ['All Deadlines', 'By Entity', 'By Month', 'Critical'],
    thumbnail: '/templates/deadline-tracker.png',
    isFavorite: true,
    complexity: 'simple'
  },
];

export const reportHistory = [
  {
    id: 1,
    name: 'Q4 2024 Entity Register',
    type: 'Excel',
    template: 'Entity Register',
    generatedDate: '2024-12-15 14:30',
    generatedBy: 'John Doe',
    fileSize: '2.4 MB',
    downloads: 5,
    status: 'Completed'
  },
  {
    id: 2,
    name: 'Director Resolution - TechCorp Holdings',
    type: 'Word',
    template: 'Director Resolution',
    generatedDate: '2024-12-14 09:15',
    generatedBy: 'Sarah Chen',
    fileSize: '156 KB',
    downloads: 2,
    status: 'Completed'
  },
  {
    id: 3,
    name: 'AEOI Classification Report',
    type: 'Word',
    template: 'AEOI Classification Report',
    generatedDate: '2024-12-13 16:45',
    generatedBy: 'Mike Johnson',
    fileSize: '1.8 MB',
    downloads: 8,
    status: 'Completed'
  },
  {
    id: 4,
    name: 'Custom Report - Active Entities Singapore',
    type: 'Custom',
    template: 'Custom Report',
    generatedDate: '2024-12-12 11:20',
    generatedBy: 'John Doe',
    fileSize: '842 KB',
    downloads: 3,
    status: 'Completed'
  },
  {
    id: 5,
    name: 'Compliance Calendar 2025',
    type: 'Excel',
    template: 'Compliance Calendar',
    generatedDate: '2024-12-10 08:30',
    generatedBy: 'Lisa Wong',
    fileSize: '3.1 MB',
    downloads: 12,
    status: 'Completed'
  },
];

export const savedCustomReports = [
  {
    id: 1,
    name: 'Active Entities - Singapore',
    description: 'All active corporate entities registered in Singapore',
    dataSource: 'entities',
    lastRun: '2024-12-15',
    isFavorite: true,
    fieldCount: 8,
    filterCount: 2
  },
  {
    id: 2,
    name: 'Overdue Tasks Report',
    description: 'All tasks that are past their due date',
    dataSource: 'tasks',
    lastRun: '2024-12-14',
    isFavorite: true,
    fieldCount: 6,
    filterCount: 2
  },
  {
    id: 3,
    name: 'AEOI Reportable Entities',
    description: 'Entities classified as reportable under AEOI',
    dataSource: 'aeoi',
    lastRun: '2024-12-10',
    isFavorite: false,
    fieldCount: 12,
    filterCount: 3
  },
  {
    id: 4,
    name: 'Master Files - Incomplete KYC',
    description: 'Master files with incomplete KYC documentation',
    dataSource: 'master-files',
    lastRun: '2024-12-08',
    isFavorite: false,
    fieldCount: 7,
    filterCount: 1
  },
];

export const filterOperators = [
  { value: 'equals', label: 'Equals' },
  { value: 'not_equals', label: 'Not Equals' },
  { value: 'contains', label: 'Contains' },
  { value: 'starts_with', label: 'Starts With' },
  { value: 'ends_with', label: 'Ends With' },
  { value: 'greater_than', label: 'Greater Than' },
  { value: 'less_than', label: 'Less Than' },
  { value: 'between', label: 'Between' },
  { value: 'in_list', label: 'In List' },
  { value: 'is_empty', label: 'Is Empty' },
  { value: 'is_not_empty', label: 'Is Not Empty' },
];

export const dateRangePresets = [
  { value: 'today', label: 'Today' },
  { value: 'this_week', label: 'This Week' },
  { value: 'this_month', label: 'This Month' },
  { value: 'this_quarter', label: 'This Quarter' },
  { value: 'this_year', label: 'This Year' },
  { value: 'last_week', label: 'Last Week' },
  { value: 'last_month', label: 'Last Month' },
  { value: 'last_quarter', label: 'Last Quarter' },
  { value: 'last_year', label: 'Last Year' },
  { value: 'custom', label: 'Custom Range' },
];

export const mockPreviewData = [
  {
    entity_name: 'TechCorp Holdings Ltd',
    registration_number: '1234567',
    entity_type: 'Private Limited Company',
    jurisdiction: 'Singapore',
    status: 'Active',
    incorporation_date: '2020-03-15',
    financial_year_end: '2024-12-31',
    next_filing_date: '2025-03-15'
  },
  {
    entity_name: 'Global Investment Trust',
    registration_number: '7891011',
    entity_type: 'Trust',
    jurisdiction: 'British Virgin Islands',
    status: 'Active',
    incorporation_date: '2019-08-22',
    financial_year_end: '2024-03-31',
    next_filing_date: '2025-08-22'
  },
  {
    entity_name: 'Alpha Beta Partnership',
    registration_number: '5556789',
    entity_type: 'Limited Partnership',
    jurisdiction: 'Cayman Islands',
    status: 'Active',
    incorporation_date: '2021-11-10',
    financial_year_end: '2024-06-30',
    next_filing_date: '2025-11-10'
  },
];
