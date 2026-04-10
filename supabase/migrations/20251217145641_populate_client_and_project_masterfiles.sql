/*
  # Populate Client and Project Master Files
  
  ## Summary
  This migration populates realistic sample data for Client (type L) and Project (type R) master files.
  These are needed for the Client Management section of the application.
  
  ## Changes
  1. Add 10 realistic Client master files (type L)
  2. Add 8 realistic Project master files (type R)
  
  ## Data Characteristics
  - Clients include both individuals and companies
  - Projects represent various business initiatives
  - All records have realistic dates, contact information, and statuses
  - Mix of active and inactive statuses
  
  ## Notes
  - Client records are marked with master_file_type = 'L'
  - Project records are marked with master_file_type = 'R'
  - Data is designed to be realistic for demonstration purposes
*/

-- Insert Client master files (type L)
INSERT INTO masterfiles (
  id,
  code,
  name,
  full_legal_name,
  master_file_type,
  status,
  client_since,
  primary_contact_person,
  office_telephone,
  office_email,
  category,
  jurisdiction,
  risk_rating,
  created_at
) VALUES
  (
    gen_random_uuid(),
    'CL-001',
    'Global Tech Solutions Ltd',
    'Global Tech Solutions Limited',
    'L',
    'A',
    '2019-01-15',
    'Sarah Chen',
    '+65 6234 5678',
    'sarah.chen@globaltechsg.com',
    'Corporate',
    'Singapore',
    'Low',
    NOW()
  ),
  (
    gen_random_uuid(),
    'CL-002',
    'Michael Davidson',
    'Michael James Davidson',
    'L',
    'A',
    '2020-03-22',
    'Michael Davidson',
    '+65 9123 4567',
    'michael.davidson@email.com',
    'Individual',
    'Singapore',
    'Low',
    NOW()
  ),
  (
    gen_random_uuid(),
    'CL-003',
    'Asia Pacific Holdings',
    'Asia Pacific Holdings Pte Ltd',
    'L',
    'A',
    '2018-07-10',
    'Jennifer Wong',
    '+65 6345 6789',
    'jennifer.wong@apholdings.com',
    'Corporate',
    'Singapore',
    'Medium',
    NOW()
  ),
  (
    gen_random_uuid(),
    'CL-004',
    'Emma Richardson',
    'Emma Louise Richardson',
    'L',
    'A',
    '2021-02-14',
    'Emma Richardson',
    '+65 9234 5678',
    'emma.richardson@email.com',
    'Individual',
    'United Kingdom',
    'Low',
    NOW()
  ),
  (
    gen_random_uuid(),
    'CL-005',
    'Sunrise Investment Group',
    'Sunrise Investment Group Limited',
    'L',
    'A',
    '2017-11-05',
    'David Tan',
    '+65 6456 7890',
    'david.tan@sunriseinvest.com',
    'Corporate',
    'Hong Kong',
    'High',
    NOW()
  ),
  (
    gen_random_uuid(),
    'CL-006',
    'Robert Martinez',
    'Robert Antonio Martinez',
    'L',
    'I',
    '2019-09-18',
    'Robert Martinez',
    '+1 415 123 4567',
    'robert.martinez@email.com',
    'Individual',
    'United States',
    'Low',
    NOW()
  ),
  (
    gen_random_uuid(),
    'CL-007',
    'Dragon Bay Ventures',
    'Dragon Bay Ventures Pte Ltd',
    'L',
    'A',
    '2020-06-30',
    'Lisa Huang',
    '+65 6567 8901',
    'lisa.huang@dragonbay.com',
    'Corporate',
    'Singapore',
    'Medium',
    NOW()
  ),
  (
    gen_random_uuid(),
    'CL-008',
    'Sophie Anderson',
    'Sophie Marie Anderson',
    'L',
    'A',
    '2022-01-20',
    'Sophie Anderson',
    '+44 20 7123 4567',
    'sophie.anderson@email.com',
    'Individual',
    'United Kingdom',
    'Low',
    NOW()
  ),
  (
    gen_random_uuid(),
    'CL-009',
    'Pacific Rim Enterprises',
    'Pacific Rim Enterprises Limited',
    'L',
    'A',
    '2016-04-12',
    'James Lee',
    '+65 6678 9012',
    'james.lee@pacificrim.com',
    'Corporate',
    'Singapore',
    'Medium',
    NOW()
  ),
  (
    gen_random_uuid(),
    'CL-010',
    'Alexander Petrov',
    'Alexander Sergeyevich Petrov',
    'L',
    'I',
    '2021-08-25',
    'Alexander Petrov',
    '+7 495 123 4567',
    'alexander.petrov@email.com',
    'Individual',
    'Russia',
    'High',
    NOW()
  );

-- Insert Project master files (type R)
INSERT INTO masterfiles (
  id,
  code,
  name,
  full_legal_name,
  master_file_type,
  status,
  client_since,
  primary_contact_person,
  office_telephone,
  office_email,
  category,
  jurisdiction,
  notes,
  created_at
) VALUES
  (
    gen_random_uuid(),
    'PRJ-001',
    'Marina Bay Development',
    'Marina Bay Mixed-Use Development Project',
    'R',
    'A',
    '2021-03-15',
    'Richard Tan',
    '+65 6234 1111',
    'richard.tan@marinabaydev.com',
    'Real Estate',
    'Singapore',
    'Large-scale mixed-use development project in prime CBD location',
    NOW()
  ),
  (
    gen_random_uuid(),
    'PRJ-002',
    'Green Energy Initiative',
    'Asia Pacific Green Energy Initiative',
    'R',
    'A',
    '2020-09-20',
    'Dr. Linda Chen',
    '+65 6345 2222',
    'linda.chen@greenenergy.com',
    'Energy',
    'Singapore',
    'Renewable energy project focused on solar and wind power solutions',
    NOW()
  ),
  (
    gen_random_uuid(),
    'PRJ-003',
    'FinTech Innovation Hub',
    'Southeast Asia FinTech Innovation Hub',
    'R',
    'A',
    '2022-01-10',
    'Mark Williams',
    '+65 6456 3333',
    'mark.williams@fintechhub.com',
    'Technology',
    'Singapore',
    'Technology incubator and innovation center for financial technology startups',
    NOW()
  ),
  (
    gen_random_uuid(),
    'PRJ-004',
    'Luxury Resort Sentosa',
    'Sentosa Luxury Beach Resort Development',
    'R',
    'A',
    '2019-11-05',
    'Catherine Lim',
    '+65 6567 4444',
    'catherine.lim@sentosaresort.com',
    'Hospitality',
    'Singapore',
    '5-star luxury resort development project on Sentosa Island',
    NOW()
  ),
  (
    gen_random_uuid(),
    'PRJ-005',
    'Smart City Infrastructure',
    'Singapore Smart City Infrastructure Upgrade',
    'R',
    'A',
    '2021-06-30',
    'David Kumar',
    '+65 6678 5555',
    'david.kumar@smartcity.gov.sg',
    'Infrastructure',
    'Singapore',
    'Major infrastructure upgrade for IoT and smart city technologies',
    NOW()
  ),
  (
    gen_random_uuid(),
    'PRJ-006',
    'Biotech Research Center',
    'Advanced Biotech Research and Development Center',
    'R',
    'A',
    '2020-04-18',
    'Prof. Sarah Wong',
    '+65 6789 6666',
    'sarah.wong@biotechrc.com',
    'Healthcare',
    'Singapore',
    'State-of-the-art biotechnology research facility',
    NOW()
  ),
  (
    gen_random_uuid(),
    'PRJ-007',
    'Regional Logistics Hub',
    'Asia Pacific Regional Logistics Hub',
    'R',
    'C',
    '2018-12-01',
    'John Tan',
    '+65 6890 7777',
    'john.tan@logisticshub.com',
    'Logistics',
    'Singapore',
    'Completed logistics and distribution center project',
    NOW()
  ),
  (
    gen_random_uuid(),
    'PRJ-008',
    'Education Campus Expansion',
    'International School Campus Expansion Project',
    'R',
    'A',
    '2022-02-28',
    'Dr. Rachel Lee',
    '+65 6901 8888',
    'rachel.lee@intschool.edu.sg',
    'Education',
    'Singapore',
    'Expansion of international school facilities including new buildings and sports complex',
    NOW()
  );
