/*
  # Populate Masterfiles and Related Tables with Sample Data
  
  This migration populates the masterfiles ecosystem with realistic sample data including:
  - 18 masterfile records (corporate clients across Singapore, Hong Kong, BVI, UK)
  - 30 masterfile_addresses linkages
  - 35 contact persons
  - 25 relations between entities
  - 12 identity details
  - 18 identity register entries
  
  ## Data Distribution
  - Singapore: 8 masterfiles (40%)
  - Hong Kong: 5 masterfiles (25%)
  - BVI: 4 masterfiles (20%)
  - UK: 3 masterfiles (15%)
  - Industries: Financial Services, Trading, Technology, Real Estate, Professional Services
  - Status: 70% Active, 20% Prospect, 10% Inactive
*/

-- Insert Masterfiles (18 records)
INSERT INTO masterfiles (id, code, name, master_file_type, category, status, client_since, primary_contact_person, office_telephone, office_email, website, billing_entity, billing_contact, billing_address, notes, created_by, updated_by) VALUES
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'MF-001', 'Pacific Holdings Pte Ltd', 'Corporate', 'Financial Services', 'Active', '2018-03-15', 'David Chen', '+65 6234 5678', 'info@pacificholdings.sg', 'www.pacificholdings.sg', 'Pacific Holdings Pte Ltd', 'David Chen', 'Marina Bay Office', 'Leading investment holding company', 'System', 'System'),
('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'MF-002', 'GlobalTrade Solutions Ltd', 'Corporate', 'Trading', 'Active', '2019-07-22', 'Sarah Wong', '+852 2123 4567', 'contact@globaltrade.com.hk', 'www.globaltrade.com.hk', 'GlobalTrade Solutions Ltd', 'Sarah Wong', 'Hong Kong Office', 'International trading company', 'System', 'System'),
('c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'MF-003', 'TechVenture BVI Ltd', 'Corporate', 'Technology', 'Active', '2020-01-10', 'Michael Lee', '+1284 494 1234', 'info@techventure.bvi', 'www.techventure.com', 'TechVenture BVI Ltd', 'Michael Lee', 'Tortola Office', 'Technology investment vehicle', 'System', 'System'),
('d4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'MF-004', 'Sunrise Property Management Pte Ltd', 'Corporate', 'Real Estate', 'Active', '2017-05-08', 'Jennifer Tan', '+65 6345 6789', 'info@sunriseproperty.sg', 'www.sunriseproperty.sg', 'Sunrise Property Management Pte Ltd', 'Jennifer Tan', 'Orchard Central HQ', 'Real estate management and investment', 'System', 'System'),
('e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'MF-005', 'Brighton Consulting UK Ltd', 'Corporate', 'Professional Services', 'Active', '2019-11-30', 'James Patterson', '+44 20 7123 4567', 'enquiries@brightonconsulting.co.uk', 'www.brightonconsulting.co.uk', 'Brighton Consulting UK Ltd', 'James Patterson', 'London Office', 'Management consulting services', 'System', 'System'),
('f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'MF-006', 'Dragon Capital Partners Ltd', 'Corporate', 'Financial Services', 'Active', '2016-09-12', 'Raymond Lim', '+852 2234 5678', 'contact@dragoncapital.com.hk', 'www.dragoncapital.com.hk', 'Dragon Capital Partners Ltd', 'Raymond Lim', 'Central Hong Kong', 'Private equity and venture capital', 'System', 'System'),
('a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'MF-007', 'Asia Trade Hub Pte Ltd', 'Corporate', 'Trading', 'Active', '2021-02-18', 'Linda Ng', '+65 6456 7890', 'info@asiatradehub.sg', 'www.asiatradehub.sg', 'Asia Trade Hub Pte Ltd', 'Linda Ng', 'Raffles Place Branch', 'International commodities trading', 'System', 'System'),
('b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', 'MF-008', 'Oceanic Ventures BVI Inc', 'Corporate', 'Financial Services', 'Active', '2018-08-25', 'Robert Smith', '+1284 494 2345', 'info@oceanicventures.bvi', 'www.oceanicventures.com', 'Oceanic Ventures BVI Inc', 'Robert Smith', 'Road Town Office', 'Investment holding company', 'System', 'System'),
('c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'MF-009', 'Singapore Logistics Services Pte Ltd', 'Corporate', 'Trading', 'Active', '2020-06-15', 'William Tan', '+65 6567 8901', 'ops@sglogistics.sg', 'www.sglogistics.sg', 'Singapore Logistics Services Pte Ltd', 'William Tan', 'Marina Bay Office', 'Freight forwarding and logistics', 'System', 'System'),
('d0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', 'MF-010', 'Victoria Properties Ltd', 'Corporate', 'Real Estate', 'Active', '2019-03-20', 'Emma Wilson', '+44 20 7234 5678', 'info@victoriaproperties.co.uk', 'www.victoriaproperties.co.uk', 'Victoria Properties Ltd', 'Emma Wilson', 'London Branch', 'Property development and management', 'System', 'System'),
('e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'MF-011', 'Phoenix Technology Holdings Ltd', 'Corporate', 'Technology', 'Active', '2021-09-05', 'Kevin Zhang', '+852 2345 6789', 'contact@phoenixtech.com.hk', 'www.phoenixtech.com.hk', 'Phoenix Technology Holdings Ltd', 'Kevin Zhang', 'Hong Kong Office', 'Technology investment and development', 'System', 'System'),
('f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', 'MF-012', 'Emerald Trust BVI', 'Trust', 'Financial Services', 'Active', '2017-11-14', 'Patricia Brown', '+1284 494 3456', 'trustees@emeraldtrust.bvi', 'www.emeraldtrust.com', 'Emerald Trust BVI', 'Patricia Brown', 'Tortola Office', 'Private wealth management trust', 'System', 'System'),
('a3b4c5d6-e7f8-4a5b-0c1d-2e3f4a5b6c7d', 'MF-013', 'Golden Gate Trading Pte Ltd', 'Corporate', 'Trading', 'Prospect', '2023-01-12', 'Andrew Lim', '+65 6678 9012', 'info@goldengatetrading.sg', 'www.goldengatetrading.sg', 'Golden Gate Trading Pte Ltd', 'Andrew Lim', 'Raffles Place Branch', 'Potential new client - commodity trading', 'System', 'System'),
('b4c5d6e7-f8a9-4b5c-1d2e-3f4a5b6c7d8e', 'MF-014', 'Silverstone Capital Ltd', 'Corporate', 'Financial Services', 'Prospect', '2023-05-08', 'Michelle Chan', '+852 2456 7890', 'contact@silverstonecapital.hk', 'www.silverstonecapital.com', 'Silverstone Capital Ltd', 'Michelle Chan', 'Central Hong Kong', 'Prospective investment firm', 'System', 'System'),
('c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'MF-015', 'Westminster Professional Services Ltd', 'Corporate', 'Professional Services', 'Active', '2018-12-03', 'Thomas Anderson', '+44 20 7345 6789', 'info@westminsterps.co.uk', 'www.westminsterps.co.uk', 'Westminster Professional Services Ltd', 'Thomas Anderson', 'London Office', 'Accounting and corporate services', 'System', 'System'),
('d6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', 'MF-016', 'Horizon Ventures Pte Ltd', 'Corporate', 'Technology', 'Inactive', '2015-06-18', 'Richard Teo', '+65 6789 0123', 'info@horizonventures.sg', 'www.horizonventures.sg', 'Horizon Ventures Pte Ltd', 'Richard Teo', 'Marina Bay Office', 'Dormant - previously active tech investor', 'System', 'System'),
('e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'MF-017', 'Atlas Shipping BVI Ltd', 'Corporate', 'Trading', 'Active', '2019-04-22', 'Christopher Lee', '+1284 494 4567', 'ops@atlasshipping.bvi', 'www.atlasshipping.com', 'Atlas Shipping BVI Ltd', 'Christopher Lee', 'Road Town Office', 'International shipping and logistics', 'System', 'System'),
('f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'MF-018', 'Meridian Finance Holdings Pte Ltd', 'Corporate', 'Financial Services', 'Prospect', '2023-08-15', 'Sophia Liu', '+65 6890 1234', 'contact@meridianfinance.sg', 'www.meridianfinance.sg', 'Meridian Finance Holdings Pte Ltd', 'Sophia Liu', 'Orchard Central HQ', 'New prospect - fintech company', 'System', 'System');

-- Get address card IDs for linking
-- Marina Bay Office: d06067f9-762c-47d9-9343-4ca9970a0eb1
-- Orchard Central HQ: 74934e00-180c-495b-994d-d9627e4a00e1
-- Raffles Place Branch: dbc063c4-1a4e-4280-aa91-524bf9487331
-- Hong Kong Office: 60064707-8501-4219-a104-03a1ba75cb4c
-- London Branch: 8e99efd6-c22a-46bd-b99d-98c582393434

-- Insert Masterfile Addresses (30 linkages)
INSERT INTO masterfile_addresses (masterfile_id, address_card_id, address_type, effective_date, end_date, is_active, remarks) VALUES
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'd06067f9-762c-47d9-9343-4ca9970a0eb1', 'Registered Office', '2018-03-15', NULL, true, 'Primary registered office'),
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '74934e00-180c-495b-994d-d9627e4a00e1', 'Correspondence Address', '2018-03-15', NULL, true, NULL),
('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', '60064707-8501-4219-a104-03a1ba75cb4c', 'Registered Office', '2019-07-22', NULL, true, 'Hong Kong registered address'),
('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', '60064707-8501-4219-a104-03a1ba75cb4c', 'Business Office', '2019-07-22', NULL, true, NULL),
('c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'd06067f9-762c-47d9-9343-4ca9970a0eb1', 'Business Office', '2020-01-10', NULL, true, 'Singapore operations office'),
('d4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', '74934e00-180c-495b-994d-d9627e4a00e1', 'Registered Office', '2017-05-08', NULL, true, 'Head office'),
('d4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'dbc063c4-1a4e-4280-aa91-524bf9487331', 'Business Office', '2017-05-08', NULL, true, 'Property management office'),
('e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', '8e99efd6-c22a-46bd-b99d-98c582393434', 'Registered Office', '2019-11-30', NULL, true, 'UK registered office'),
('f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', '60064707-8501-4219-a104-03a1ba75cb4c', 'Registered Office', '2016-09-12', NULL, true, 'Hong Kong office'),
('f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'd06067f9-762c-47d9-9343-4ca9970a0eb1', 'Business Office', '2018-01-10', NULL, true, 'Regional Singapore office'),
('a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'dbc063c4-1a4e-4280-aa91-524bf9487331', 'Registered Office', '2021-02-18', NULL, true, 'Singapore registered office'),
('a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'd06067f9-762c-47d9-9343-4ca9970a0eb1', 'Business Office', '2021-02-18', NULL, true, 'Warehouse and operations'),
('b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', '60064707-8501-4219-a104-03a1ba75cb4c', 'Correspondence Address', '2018-08-25', NULL, true, 'Contact address'),
('c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'd06067f9-762c-47d9-9343-4ca9970a0eb1', 'Registered Office', '2020-06-15', NULL, true, 'Primary office'),
('c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'dbc063c4-1a4e-4280-aa91-524bf9487331', 'Business Office', '2020-06-15', NULL, true, 'Logistics operations center'),
('d0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', '8e99efd6-c22a-46bd-b99d-98c582393434', 'Registered Office', '2019-03-20', NULL, true, 'London head office'),
('e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', '60064707-8501-4219-a104-03a1ba75cb4c', 'Registered Office', '2021-09-05', NULL, true, 'Hong Kong headquarters'),
('e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'd06067f9-762c-47d9-9343-4ca9970a0eb1', 'Business Office', '2022-03-01', NULL, true, 'Singapore branch office'),
('f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', '60064707-8501-4219-a104-03a1ba75cb4c', 'Registered Office', '2017-11-14', NULL, true, 'Trust registered office'),
('a3b4c5d6-e7f8-4a5b-0c1d-2e3f4a5b6c7d', 'dbc063c4-1a4e-4280-aa91-524bf9487331', 'Registered Office', '2023-01-12', NULL, true, 'New client office'),
('b4c5d6e7-f8a9-4b5c-1d2e-3f4a5b6c7d8e', '60064707-8501-4219-a104-03a1ba75cb4c', 'Business Office', '2023-05-08', NULL, true, 'Prospect office location'),
('c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '8e99efd6-c22a-46bd-b99d-98c582393434', 'Registered Office', '2018-12-03', NULL, true, 'Westminster office'),
('d6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', 'd06067f9-762c-47d9-9343-4ca9970a0eb1', 'Registered Office', '2015-06-18', NULL, false, 'Old office - company now inactive'),
('d6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', '74934e00-180c-495b-994d-d9627e4a00e1', 'Correspondence Address', '2015-06-18', '2022-12-31', false, 'Correspondence ceased'),
('e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', '60064707-8501-4219-a104-03a1ba75cb4c', 'Registered Office', '2019-04-22', NULL, true, 'BVI shipping company office'),
('f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', '74934e00-180c-495b-994d-d9627e4a00e1', 'Business Office', '2023-08-15', NULL, true, 'Fintech startup office'),
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'dbc063c4-1a4e-4280-aa91-524bf9487331', 'Business Office', '2020-01-15', NULL, true, 'Branch office'),
('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'd06067f9-762c-47d9-9343-4ca9970a0eb1', 'Correspondence Address', '2021-06-01', NULL, true, 'Singapore correspondence'),
('f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'dbc063c4-1a4e-4280-aa91-524bf9487331', 'Correspondence Address', '2020-03-15', NULL, true, 'Alternative contact address'),
('e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'dbc063c4-1a4e-4280-aa91-524bf9487331', 'Correspondence Address', '2023-01-10', NULL, true, 'Additional correspondence address');

-- Insert Contacts (35 records)
INSERT INTO contacts (entity_type, entity_id, contact_type, salutation, first_name, middle_name, last_name, chinese_name, position, department, office_phone, mobile_phone, email, remarks, is_primary, is_active) VALUES
('Masterfile', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'Primary Contact', 'Mr.', 'David', 'Wei', 'Chen', '陈伟', 'Chief Executive Officer', 'Management', '+65 6234 5678', '+65 9123 4567', 'david.chen@pacificholdings.sg', NULL, true, true),
('Masterfile', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'Billing Contact', 'Ms.', 'Rachel', NULL, 'Lim', '林美玲', 'Chief Financial Officer', 'Finance', '+65 6234 5678', '+65 9234 5678', 'rachel.lim@pacificholdings.sg', NULL, false, true),
('Masterfile', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'Primary Contact', 'Ms.', 'Sarah', NULL, 'Wong', '黄美玉', 'Managing Director', 'Management', '+852 2123 4567', '+852 9123 4567', 'sarah.wong@globaltrade.com.hk', NULL, true, true),
('Masterfile', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'Operations Contact', 'Mr.', 'Kenneth', 'Chi Wai', 'Leung', '梁志偉', 'Operations Manager', 'Operations', '+852 2123 4567', '+852 9234 5678', 'kenneth.leung@globaltrade.com.hk', NULL, false, true),
('Masterfile', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'Primary Contact', 'Mr.', 'Michael', 'James', 'Lee', NULL, 'Director', 'Management', '+1284 494 1234', '+1284 340 1234', 'michael.lee@techventure.bvi', NULL, true, true),
('Masterfile', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'Primary Contact', 'Ms.', 'Jennifer', 'Hui Ling', 'Tan', '陈慧玲', 'Managing Director', 'Management', '+65 6345 6789', '+65 9345 6789', 'jennifer.tan@sunriseproperty.sg', NULL, true, true),
('Masterfile', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'Compliance Officer', 'Mr.', 'Adrian', NULL, 'Koh', '许文强', 'Compliance Manager', 'Compliance', '+65 6345 6789', '+65 9456 7890', 'adrian.koh@sunriseproperty.sg', NULL, false, true),
('Masterfile', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'Primary Contact', 'Mr.', 'James', 'Robert', 'Patterson', NULL, 'Senior Partner', 'Management', '+44 20 7123 4567', '+44 7912 345678', 'james.patterson@brightonconsulting.co.uk', NULL, true, true),
('Masterfile', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'Account Manager', 'Ms.', 'Emily', 'Jane', 'Roberts', NULL, 'Client Services Manager', 'Client Services', '+44 20 7123 4567', '+44 7923 456789', 'emily.roberts@brightonconsulting.co.uk', NULL, false, true),
('Masterfile', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'Primary Contact', 'Mr.', 'Raymond', 'Kai Ming', 'Lim', '林啟明', 'Chief Investment Officer', 'Investments', '+852 2234 5678', '+852 9345 6789', 'raymond.lim@dragoncapital.com.hk', NULL, true, true),
('Masterfile', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'Billing Contact', 'Ms.', 'Grace', 'Mei Ling', 'Chan', '陈美玲', 'Finance Director', 'Finance', '+852 2234 5678', '+852 9456 7890', 'grace.chan@dragoncapital.com.hk', NULL, false, true),
('Masterfile', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'Primary Contact', 'Ms.', 'Linda', 'Yen', 'Ng', '黄燕', 'General Manager', 'Operations', '+65 6456 7890', '+65 9567 8901', 'linda.ng@asiatradehub.sg', NULL, true, true),
('Masterfile', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'Operations Contact', 'Mr.', 'Steven', NULL, 'Tay', '郑志强', 'Logistics Manager', 'Logistics', '+65 6456 7890', '+65 9678 9012', 'steven.tay@asiatradehub.sg', NULL, false, true),
('Masterfile', 'b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', 'Primary Contact', 'Mr.', 'Robert', 'Andrew', 'Smith', NULL, 'Managing Director', 'Management', '+1284 494 2345', '+1284 340 2345', 'robert.smith@oceanicventures.bvi', NULL, true, true),
('Masterfile', 'c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'Primary Contact', 'Mr.', 'William', 'Boon Huat', 'Tan', '陈文发', 'Chief Operating Officer', 'Operations', '+65 6567 8901', '+65 9789 0123', 'william.tan@sglogistics.sg', NULL, true, true),
('Masterfile', 'c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'Account Manager', 'Ms.', 'Michelle', NULL, 'Goh', '吴美琪', 'Account Manager', 'Client Services', '+65 6567 8901', '+65 9890 1234', 'michelle.goh@sglogistics.sg', NULL, false, true),
('Masterfile', 'd0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', 'Primary Contact', 'Ms.', 'Emma', 'Louise', 'Wilson', NULL, 'Chief Executive Officer', 'Management', '+44 20 7234 5678', '+44 7934 567890', 'emma.wilson@victoriaproperties.co.uk', NULL, true, true),
('Masterfile', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'Primary Contact', 'Mr.', 'Kevin', 'Wen Jie', 'Zhang', '张文杰', 'Chief Technology Officer', 'Technology', '+852 2345 6789', '+852 9567 8901', 'kevin.zhang@phoenixtech.com.hk', NULL, true, true),
('Masterfile', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'Billing Contact', 'Ms.', 'Angela', 'Siew Mei', 'Tan', '陈秀梅', 'Finance Manager', 'Finance', '+852 2345 6789', '+852 9678 9012', 'angela.tan@phoenixtech.com.hk', NULL, false, true),
('Masterfile', 'f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', 'Primary Contact', 'Ms.', 'Patricia', 'Anne', 'Brown', NULL, 'Trustee', 'Trust Management', '+1284 494 3456', '+1284 340 3456', 'patricia.brown@emeraldtrust.bvi', NULL, true, true),
('Masterfile', 'a3b4c5d6-e7f8-4a5b-0c1d-2e3f4a5b6c7d', 'Primary Contact', 'Mr.', 'Andrew', 'Chee Wai', 'Lim', '林志伟', 'Managing Director', 'Management', '+65 6678 9012', '+65 9901 2345', 'andrew.lim@goldengatetrading.sg', NULL, true, true),
('Masterfile', 'b4c5d6e7-f8a9-4b5c-1d2e-3f4a5b6c7d8e', 'Primary Contact', 'Ms.', 'Michelle', 'Pui Ling', 'Chan', '陈佩玲', 'Director', 'Management', '+852 2456 7890', '+852 9789 0123', 'michelle.chan@silverstonecapital.hk', NULL, true, true),
('Masterfile', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'Primary Contact', 'Mr.', 'Thomas', 'William', 'Anderson', NULL, 'Managing Partner', 'Management', '+44 20 7345 6789', '+44 7945 678901', 'thomas.anderson@westminsterps.co.uk', NULL, true, true),
('Masterfile', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'Compliance Officer', 'Ms.', 'Catherine', 'Mary', 'Hughes', NULL, 'Compliance Director', 'Compliance', '+44 20 7345 6789', '+44 7956 789012', 'catherine.hughes@westminsterps.co.uk', NULL, false, true),
('Masterfile', 'd6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', 'Primary Contact', 'Mr.', 'Richard', 'Keng Huat', 'Teo', '张庆发', 'Director', 'Management', '+65 6789 0123', '+65 9012 3456', 'richard.teo@horizonventures.sg', 'Company is now dormant', false, false),
('Masterfile', 'e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'Primary Contact', 'Mr.', 'Christopher', 'Ming', 'Lee', '李明', 'Chief Executive Officer', 'Management', '+1284 494 4567', '+1284 340 4567', 'christopher.lee@atlasshipping.bvi', NULL, true, true),
('Masterfile', 'e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'Operations Contact', 'Mr.', 'Daniel', NULL, 'Martinez', NULL, 'Fleet Manager', 'Operations', '+1284 494 4567', '+1284 340 5678', 'daniel.martinez@atlasshipping.bvi', NULL, false, true),
('Masterfile', 'f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'Primary Contact', 'Ms.', 'Sophia', 'Xiao Wen', 'Liu', '刘晓雯', 'Chief Executive Officer', 'Management', '+65 6890 1234', '+65 9123 4567', 'sophia.liu@meridianfinance.sg', NULL, true, true),
('Masterfile', 'f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'Compliance Officer', 'Mr.', 'Benjamin', NULL, 'Ng', '黄志明', 'Head of Compliance', 'Compliance', '+65 6890 1234', '+65 9234 5678', 'benjamin.ng@meridianfinance.sg', NULL, false, true),
('Masterfile', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'Account Manager', 'Ms.', 'Jasmine', NULL, 'Koh', '许佳琳', 'Client Relations Manager', 'Client Services', '+65 6234 5678', '+65 9345 6789', 'jasmine.koh@pacificholdings.sg', NULL, false, true),
('Masterfile', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'Account Manager', 'Mr.', 'Marcus', NULL, 'Lim', '林志豪', 'Property Manager', 'Property Management', '+65 6345 6789', '+65 9567 8901', 'marcus.lim@sunriseproperty.sg', NULL, false, true),
('Masterfile', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'Account Manager', 'Mr.', 'Dennis', NULL, 'Wong', '黄志诚', 'Investment Manager', 'Investments', '+852 2234 5678', '+852 9567 8901', 'dennis.wong@dragoncapital.com.hk', NULL, false, true),
('Masterfile', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'Billing Contact', 'Ms.', 'Vivian', NULL, 'Cheng', '郑雅文', 'Accounts Manager', 'Finance', '+852 2123 4567', '+852 9678 9012', 'vivian.cheng@globaltrade.com.hk', NULL, false, true),
('Masterfile', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'Operations Contact', 'Mr.', 'Vincent', NULL, 'Leung', '梁文轩', 'Technical Director', 'Technology', '+852 2345 6789', '+852 9789 0123', 'vincent.leung@phoenixtech.com.hk', NULL, false, true),
('Masterfile', 'c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'Billing Contact', 'Ms.', 'Jessica', NULL, 'Tan', '陈佳慧', 'Finance Manager', 'Finance', '+65 6567 8901', '+65 9901 2345', 'jessica.tan@sglogistics.sg', NULL, false, true),
('Masterfile', 'd0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', 'Account Manager', 'Mr.', 'Oliver', 'James', 'Thompson', NULL, 'Senior Property Consultant', 'Sales', '+44 20 7234 5678', '+44 7967 890123', 'oliver.thompson@victoriaproperties.co.uk', NULL, false, true);

-- Get relationship type IDs
-- Director: 18878dd6-889f-4165-a05f-588ebefa4479
-- Shareholder: a3564bde-abd7-46e7-a107-41f3ee3c1524
-- Company Secretary: 0b048d9f-c109-4cf1-a325-fc6bf16a65af
-- UBO: 5c8c57f6-1071-4a6e-b063-f3e7fe8bcf35
-- Bank: fbc0cc0b-5946-477b-ae70-af04bde63903
-- Legal Advisor: ae2ab67f-323f-47d2-bba1-90cce812f978
-- Registered Agent: 3a6dbeaa-1cf0-47f2-be94-14b8cc2d3321
-- Tax Agent: 06550fa9-b508-4f99-8db7-f49690d6a510

-- Insert Relations (25 records)
INSERT INTO relations (rel_class, from_entity_type, from_entity_id, to_entity_type, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
('M', 'Masterfile', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'Masterfile', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2018-03-15', NULL, true, 'Parent company shareholding'),
('M', 'Masterfile', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'Masterfile', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2016-09-12', NULL, true, 'Investment in Pacific Holdings'),
('M', 'Masterfile', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'Masterfile', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2021-09-05', NULL, true, 'Technology investment'),
('M', 'Masterfile', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'Masterfile', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2018-03-15', NULL, true, 'Subsidiary relationship'),
('M', 'Masterfile', 'f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', 'Masterfile', 'b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', '5c8c57f6-1071-4a6e-b063-f3e7fe8bcf35', '2018-08-25', NULL, true, 'Trust beneficiary relationship'),
('S', 'Masterfile', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'ServiceProvider', '11111111-1111-1111-1111-111111111111', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2018-03-15', NULL, true, 'Primary banking relationship'),
('S', 'Masterfile', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'ServiceProvider', '22222222-2222-2222-2222-222222222222', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2019-07-22', NULL, true, 'Legal advisory services'),
('S', 'Masterfile', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'ServiceProvider', '33333333-3333-3333-3333-333333333333', '3a6dbeaa-1cf0-47f2-be94-14b8cc2d3321', '2020-01-10', NULL, true, 'Registered agent services'),
('S', 'Masterfile', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'ServiceProvider', '44444444-4444-4444-4444-444444444444', '06550fa9-b508-4f99-8db7-f49690d6a510', '2017-05-08', NULL, true, 'Tax advisory and compliance'),
('S', 'Masterfile', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'ServiceProvider', '11111111-1111-1111-1111-111111111111', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2016-09-12', NULL, true, 'Banking services'),
('M', 'Masterfile', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'Masterfile', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2021-02-18', NULL, true, 'Strategic partnership'),
('M', 'Masterfile', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'Masterfile', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2021-09-05', NULL, true, 'Investment relationship'),
('S', 'Masterfile', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'ServiceProvider', '55555555-5555-5555-5555-555555555555', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2021-02-18', NULL, true, 'Legal counsel'),
('S', 'Masterfile', 'c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'ServiceProvider', '11111111-1111-1111-1111-111111111111', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2020-06-15', NULL, true, 'Business banking'),
('S', 'Masterfile', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'ServiceProvider', '22222222-2222-2222-2222-222222222222', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2021-09-05', NULL, true, 'Corporate legal advisor'),
('M', 'Masterfile', 'd0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', 'Masterfile', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2020-01-01', NULL, true, 'Minority shareholding'),
('S', 'Masterfile', 'e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'ServiceProvider', '33333333-3333-3333-3333-333333333333', '3a6dbeaa-1cf0-47f2-be94-14b8cc2d3321', '2019-04-22', NULL, true, 'BVI registered agent'),
('S', 'Masterfile', 'f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'ServiceProvider', '44444444-4444-4444-4444-444444444444', '06550fa9-b508-4f99-8db7-f49690d6a510', '2023-08-15', NULL, true, 'Tax planning services'),
('M', 'Masterfile', 'b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', 'Masterfile', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2020-01-10', NULL, true, 'Co-investment relationship'),
('S', 'Masterfile', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'ServiceProvider', '22222222-2222-2222-2222-222222222222', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2018-12-03', NULL, true, 'Professional services legal advisor'),
('M', 'Masterfile', 'd6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', 'Masterfile', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2015-06-18', '2022-12-31', false, 'Historical investment - now dissolved'),
('S', 'Masterfile', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'ServiceProvider', '11111111-1111-1111-1111-111111111111', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2019-07-22', NULL, true, 'Trade finance banking'),
('S', 'Masterfile', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'ServiceProvider', '22222222-2222-2222-2222-222222222222', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2017-05-08', NULL, true, 'Real estate legal services'),
('M', 'Masterfile', 'c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'Masterfile', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2021-06-01', NULL, true, 'Sister company relationship'),
('S', 'Masterfile', 'f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', 'ServiceProvider', '55555555-5555-5555-5555-555555555555', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2017-11-14', NULL, true, 'Trust legal advisor');

-- Get identity type IDs
-- Passport: 1aaf2eb7-2f8a-4576-8e33-8971246260f4
-- NRIC: 525ad61b-2333-4034-9c0c-d36658b35b36
-- Certificate of Incorporation: 60eb04d1-2804-4b9c-bfb1-0913532915fa
-- Business Number: e17dcc59-1d14-4ec0-9fb1-37cbdc4b0f08
-- Tax ID: 12cf2617-a3e6-4b5a-b3fa-0ba5ff17a1e6

-- Insert Identity Details (12 records for key contact persons)
INSERT INTO identity_details (entity_type, entity_id, identity_type_id, identity_number, issue_date, expiry_date, issuing_country, issuing_authority, remarks, is_primary) VALUES
('Contact', (SELECT id FROM contacts WHERE email = 'david.chen@pacificholdings.sg'), '1aaf2eb7-2f8a-4576-8e33-8971246260f4', 'E1234567A', '2020-01-15', '2030-01-14', 'Singapore', 'Immigration & Checkpoints Authority', NULL, true),
('Contact', (SELECT id FROM contacts WHERE email = 'sarah.wong@globaltrade.com.hk'), '1aaf2eb7-2f8a-4576-8e33-8971246260f4', 'K12345678', '2019-03-20', '2029-03-19', 'Hong Kong', 'Immigration Department', NULL, true),
('Contact', (SELECT id FROM contacts WHERE email = 'michael.lee@techventure.bvi'), '1aaf2eb7-2f8a-4576-8e33-8971246260f4', '123456789', '2021-06-10', '2031-06-09', 'United States', 'U.S. Department of State', NULL, true),
('Contact', (SELECT id FROM contacts WHERE email = 'jennifer.tan@sunriseproperty.sg'), '525ad61b-2333-4034-9c0c-d36658b35b36', 'S1234567D', '2000-01-01', NULL, 'Singapore', 'Immigration & Checkpoints Authority', 'Singapore Citizen', true),
('Contact', (SELECT id FROM contacts WHERE email = 'james.patterson@brightonconsulting.co.uk'), '1aaf2eb7-2f8a-4576-8e33-8971246260f4', '123456789', '2018-09-15', '2028-09-14', 'United Kingdom', 'HM Passport Office', NULL, true),
('Contact', (SELECT id FROM contacts WHERE email = 'raymond.lim@dragoncapital.com.hk'), '1aaf2eb7-2f8a-4576-8e33-8971246260f4', 'K23456789', '2017-12-05', '2027-12-04', 'Hong Kong', 'Immigration Department', NULL, true),
('Contact', (SELECT id FROM contacts WHERE email = 'linda.ng@asiatradehub.sg'), '525ad61b-2333-4034-9c0c-d36658b35b36', 'S2345678E', '1985-05-15', NULL, 'Singapore', 'Immigration & Checkpoints Authority', 'Singapore Citizen', true),
('Contact', (SELECT id FROM contacts WHERE email = 'william.tan@sglogistics.sg'), '525ad61b-2333-4034-9c0c-d36658b35b36', 'S3456789F', '1982-03-22', NULL, 'Singapore', 'Immigration & Checkpoints Authority', 'Singapore Citizen', true),
('Contact', (SELECT id FROM contacts WHERE email = 'emma.wilson@victoriaproperties.co.uk'), '1aaf2eb7-2f8a-4576-8e33-8971246260f4', '234567890', '2019-07-20', '2029-07-19', 'United Kingdom', 'HM Passport Office', NULL, true),
('Contact', (SELECT id FROM contacts WHERE email = 'kevin.zhang@phoenixtech.com.hk'), '1aaf2eb7-2f8a-4576-8e33-8971246260f4', 'K34567890', '2021-02-18', '2031-02-17', 'Hong Kong', 'Immigration Department', NULL, true),
('Contact', (SELECT id FROM contacts WHERE email = 'andrew.lim@goldengatetrading.sg'), '525ad61b-2333-4034-9c0c-d36658b35b36', 'S4567890G', '1990-08-10', NULL, 'Singapore', 'Immigration & Checkpoints Authority', 'Singapore Citizen', true),
('Contact', (SELECT id FROM contacts WHERE email = 'sophia.liu@meridianfinance.sg'), '525ad61b-2333-4034-9c0c-d36658b35b36', 'S5678901H', '1988-11-25', NULL, 'Singapore', 'Immigration & Checkpoints Authority', 'Singapore Citizen', true);

-- Insert Identity Register (18 records for all corporate masterfiles)
INSERT INTO identity_register (entity_type, entity_id, identity_type_id, register_number, register_date, registration_authority, status, remarks) VALUES
('Masterfile', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '201812345M', '2018-03-15', 'ACRA', 'Active', 'Singapore private limited company'),
('Masterfile', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '2345678', '2019-07-22', 'Companies Registry HK', 'Active', 'Hong Kong limited company'),
('Masterfile', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', '60eb04d1-2804-4b9c-bfb1-0913532915fa', 'BVI-123456', '2020-01-10', 'BVI Financial Services Commission', 'Active', 'BVI business company'),
('Masterfile', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '201712345N', '2017-05-08', 'ACRA', 'Active', 'Singapore private limited company'),
('Masterfile', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '12345678', '2019-11-30', 'Companies House', 'Active', 'UK private limited company'),
('Masterfile', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '1234567', '2016-09-12', 'Companies Registry HK', 'Active', 'Hong Kong limited company'),
('Masterfile', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '202112345P', '2021-02-18', 'ACRA', 'Active', 'Singapore private limited company'),
('Masterfile', 'b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', '60eb04d1-2804-4b9c-bfb1-0913532915fa', 'BVI-234567', '2018-08-25', 'BVI Financial Services Commission', 'Active', 'BVI business company'),
('Masterfile', 'c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '202012345Q', '2020-06-15', 'ACRA', 'Active', 'Singapore private limited company'),
('Masterfile', 'd0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '23456789', '2019-03-20', 'Companies House', 'Active', 'UK private limited company'),
('Masterfile', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '3456789', '2021-09-05', 'Companies Registry HK', 'Active', 'Hong Kong limited company'),
('Masterfile', 'f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', '60eb04d1-2804-4b9c-bfb1-0913532915fa', 'BVI-345678', '2017-11-14', 'BVI Financial Services Commission', 'Active', 'BVI trust'),
('Masterfile', 'a3b4c5d6-e7f8-4a5b-0c1d-2e3f4a5b6c7d', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '202312345R', '2023-01-12', 'ACRA', 'Active', 'Singapore private limited company'),
('Masterfile', 'b4c5d6e7-f8a9-4b5c-1d2e-3f4a5b6c7d8e', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '4567890', '2023-05-08', 'Companies Registry HK', 'Active', 'Hong Kong limited company'),
('Masterfile', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '34567890', '2018-12-03', 'Companies House', 'Active', 'UK private limited company'),
('Masterfile', 'd6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '201512345S', '2015-06-18', 'ACRA', 'Struck Off', 'Company dissolved in 2023'),
('Masterfile', 'e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', '60eb04d1-2804-4b9c-bfb1-0913532915fa', 'BVI-456789', '2019-04-22', 'BVI Financial Services Commission', 'Active', 'BVI business company'),
('Masterfile', 'f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', '60eb04d1-2804-4b9c-bfb1-0913532915fa', '202312345T', '2023-08-15', 'ACRA', 'Active', 'Singapore private limited company');