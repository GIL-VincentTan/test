/*
  # Populate Realistic Contact Data for All Masterfiles
  
  ## Summary
  This migration populates comprehensive contact information for all 26 masterfiles:
  - 18 corporate masterfiles (MF-001 to MF-018)
  - 8 individual masterfiles (IND-001 to IND-008)
  
  ## Contact Types Distribution
  For corporate entities:
  - 2-3 office phones (TO - Office)
  - 1-2 mobile phones (TM - Mobile)
  - 1-2 business emails (EB - Email Business)
  - 1 WhatsApp for 60% of companies (WA - WhatsApp)
  - 1 website for each company (WS - Website)
  - Marked preferred contacts appropriately
  
  For individuals:
  - 1 mobile phone (TM - Mobile, preferred)
  - 1 business email (EB - Email Business)
  - 1 WhatsApp for 75% of individuals (WA - WhatsApp)
  
  ## Data Characteristics
  - Realistic phone numbers for Singapore (+65), Hong Kong (+852), UK (+44), BVI (+1284)
  - Corporate email addresses matching company domains
  - Personal email addresses for individuals
  - Appropriate effective dates matching masterfile creation
  - All contacts are active
*/

-- First, clear any existing contacts to avoid duplicates
DELETE FROM contacts WHERE masterfile_id IN (
  SELECT id FROM masterfiles WHERE code LIKE 'MF-%' OR code LIKE 'IND-%'
);

-- Corporate Masterfiles Contact Data

-- MF-001: Pacific Holdings Pte Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'MF-001', 'TO', '+65 6234 5678', true, '2018-03-15', 'Main office line'),
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'MF-001', 'TD', '+65 6234 5680', false, '2018-03-15', 'Direct line to CEO'),
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'MF-001', 'TM', '+65 9123 4567', false, '2018-03-15', 'CEO mobile'),
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'MF-001', 'EB', 'info@pacificholdings.sg', true, '2018-03-15', 'General inquiries'),
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'MF-001', 'EB', 'david.chen@pacificholdings.sg', false, '2018-03-15', 'CEO email'),
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'MF-001', 'WA', '+65 9123 4567', false, '2018-03-15', NULL),
('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'MF-001', 'WS', 'www.pacificholdings.sg', false, '2018-03-15', NULL);

-- MF-002: GlobalTrade Solutions Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'MF-002', 'TO', '+852 2123 4567', true, '2019-07-22', 'Hong Kong headquarters'),
('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'MF-002', 'TD', '+852 2123 4569', false, '2019-07-22', 'Operations department'),
('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'MF-002', 'TM', '+852 9123 4567', false, '2019-07-22', 'Managing Director mobile'),
('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'MF-002', 'EB', 'contact@globaltrade.com.hk', true, '2019-07-22', NULL),
('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'MF-002', 'EB', 'sarah.wong@globaltrade.com.hk', false, '2019-07-22', NULL),
('b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'MF-002', 'WS', 'www.globaltrade.com.hk', false, '2019-07-22', NULL);

-- MF-003: TechVenture BVI Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'MF-003', 'TO', '+1284 494 1234', true, '2020-01-10', 'BVI office'),
('c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'MF-003', 'TM', '+1284 340 1234', false, '2020-01-10', 'Director mobile'),
('c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'MF-003', 'EB', 'info@techventure.bvi', true, '2020-01-10', NULL),
('c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'MF-003', 'WA', '+1284 340 1234', false, '2020-01-10', NULL),
('c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'MF-003', 'WS', 'www.techventure.com', false, '2020-01-10', NULL);

-- MF-004: Sunrise Property Management Pte Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('d4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'MF-004', 'TO', '+65 6345 6789', true, '2017-05-08', 'Main office'),
('d4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'MF-004', 'TD', '+65 6345 6790', false, '2017-05-08', 'Property management'),
('d4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'MF-004', 'TM', '+65 9345 6789', false, '2017-05-08', NULL),
('d4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'MF-004', 'TM', '+65 9456 7890', false, '2017-05-08', 'Compliance manager mobile'),
('d4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'MF-004', 'EB', 'info@sunriseproperty.sg', true, '2017-05-08', NULL),
('d4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'MF-004', 'WA', '+65 9345 6789', false, '2017-05-08', NULL),
('d4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'MF-004', 'WS', 'www.sunriseproperty.sg', false, '2017-05-08', NULL);

-- MF-005: Brighton Consulting UK Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'MF-005', 'TO', '+44 20 7123 4567', true, '2019-11-30', 'London office'),
('e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'MF-005', 'TM', '+44 7912 345678', false, '2019-11-30', 'Senior Partner mobile'),
('e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'MF-005', 'EB', 'enquiries@brightonconsulting.co.uk', true, '2019-11-30', NULL),
('e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'MF-005', 'EB', 'james.patterson@brightonconsulting.co.uk', false, '2019-11-30', NULL),
('e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'MF-005', 'WS', 'www.brightonconsulting.co.uk', false, '2019-11-30', NULL);

-- MF-006: Dragon Capital Partners Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'MF-006', 'TO', '+852 2234 5678', true, '2016-09-12', NULL),
('f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'MF-006', 'TD', '+852 2234 5680', false, '2016-09-12', 'Investment team'),
('f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'MF-006', 'TM', '+852 9345 6789', false, '2016-09-12', NULL),
('f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'MF-006', 'EB', 'contact@dragoncapital.com.hk', true, '2016-09-12', NULL),
('f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'MF-006', 'WA', '+852 9345 6789', false, '2016-09-12', NULL),
('f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'MF-006', 'WS', 'www.dragoncapital.com.hk', false, '2016-09-12', NULL);

-- MF-007: Asia Trade Hub Pte Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'MF-007', 'TO', '+65 6456 7890', true, '2021-02-18', NULL),
('a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'MF-007', 'TD', '+65 6456 7892', false, '2021-02-18', 'Logistics department'),
('a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'MF-007', 'TM', '+65 9567 8901', false, '2021-02-18', NULL),
('a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'MF-007', 'EB', 'info@asiatradehub.sg', true, '2021-02-18', NULL),
('a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'MF-007', 'WA', '+65 9567 8901', false, '2021-02-18', NULL),
('a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'MF-007', 'WS', 'www.asiatradehub.sg', false, '2021-02-18', NULL);

-- MF-008: Oceanic Ventures BVI Inc
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', 'MF-008', 'TO', '+1284 494 2345', true, '2018-08-25', NULL),
('b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', 'MF-008', 'TM', '+1284 340 2345', false, '2018-08-25', NULL),
('b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', 'MF-008', 'EB', 'info@oceanicventures.bvi', true, '2018-08-25', NULL),
('b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', 'MF-008', 'WS', 'www.oceanicventures.com', false, '2018-08-25', NULL);

-- MF-009: Singapore Logistics Services Pte Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'MF-009', 'TO', '+65 6567 8901', true, '2020-06-15', NULL),
('c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'MF-009', 'TD', '+65 6567 8903', false, '2020-06-15', 'Operations line'),
('c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'MF-009', 'TM', '+65 9789 0123', false, '2020-06-15', NULL),
('c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'MF-009', 'EB', 'ops@sglogistics.sg', true, '2020-06-15', NULL),
('c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'MF-009', 'WA', '+65 9789 0123', false, '2020-06-15', NULL),
('c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'MF-009', 'WS', 'www.sglogistics.sg', false, '2020-06-15', NULL);

-- MF-010: Victoria Properties Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('d0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', 'MF-010', 'TO', '+44 20 7234 5678', true, '2019-03-20', NULL),
('d0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', 'MF-010', 'TM', '+44 7934 567890', false, '2019-03-20', NULL),
('d0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', 'MF-010', 'EB', 'info@victoriaproperties.co.uk', true, '2019-03-20', NULL),
('d0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', 'MF-010', 'WS', 'www.victoriaproperties.co.uk', false, '2019-03-20', NULL);

-- MF-011: Phoenix Technology Holdings Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'MF-011', 'TO', '+852 2345 6789', true, '2021-09-05', NULL),
('e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'MF-011', 'TD', '+852 2345 6790', false, '2021-09-05', 'Technical support'),
('e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'MF-011', 'TM', '+852 9456 7890', false, '2021-09-05', NULL),
('e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'MF-011', 'EB', 'contact@phoenixtech.com.hk', true, '2021-09-05', NULL),
('e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'MF-011', 'WA', '+852 9456 7890', false, '2021-09-05', NULL),
('e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'MF-011', 'WS', 'www.phoenixtech.com.hk', false, '2021-09-05', NULL);

-- MF-012: Emerald Trust BVI
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', 'MF-012', 'TO', '+1284 494 3456', true, '2017-11-14', NULL),
('f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', 'MF-012', 'TM', '+1284 340 3456', false, '2017-11-14', 'Trustee mobile'),
('f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', 'MF-012', 'EB', 'trustees@emeraldtrust.bvi', true, '2017-11-14', NULL),
('f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', 'MF-012', 'WS', 'www.emeraldtrust.com', false, '2017-11-14', NULL);

-- MF-013: Golden Gate Trading Pte Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('a3b4c5d6-e7f8-4a5b-0c1d-2e3f4a5b6c7d', 'MF-013', 'TO', '+65 6678 9012', true, '2023-01-12', NULL),
('a3b4c5d6-e7f8-4a5b-0c1d-2e3f4a5b6c7d', 'MF-013', 'TM', '+65 9678 9012', false, '2023-01-12', NULL),
('a3b4c5d6-e7f8-4a5b-0c1d-2e3f4a5b6c7d', 'MF-013', 'EB', 'info@goldengatetrading.sg', true, '2023-01-12', NULL),
('a3b4c5d6-e7f8-4a5b-0c1d-2e3f4a5b6c7d', 'MF-013', 'WA', '+65 9678 9012', false, '2023-01-12', NULL),
('a3b4c5d6-e7f8-4a5b-0c1d-2e3f4a5b6c7d', 'MF-013', 'WS', 'www.goldengatetrading.sg', false, '2023-01-12', NULL);

-- MF-014: Silverstone Capital Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('b4c5d6e7-f8a9-4b5c-1d2e-3f4a5b6c7d8e', 'MF-014', 'TO', '+852 2456 7890', true, '2023-05-08', NULL),
('b4c5d6e7-f8a9-4b5c-1d2e-3f4a5b6c7d8e', 'MF-014', 'TM', '+852 9567 8901', false, '2023-05-08', NULL),
('b4c5d6e7-f8a9-4b5c-1d2e-3f4a5b6c7d8e', 'MF-014', 'EB', 'contact@silverstonecapital.hk', true, '2023-05-08', NULL),
('b4c5d6e7-f8a9-4b5c-1d2e-3f4a5b6c7d8e', 'MF-014', 'WS', 'www.silverstonecapital.com', false, '2023-05-08', NULL);

-- MF-015: Westminster Professional Services Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'MF-015', 'TO', '+44 20 7345 6789', true, '2018-12-03', NULL),
('c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'MF-015', 'TD', '+44 20 7345 6790', false, '2018-12-03', 'Accounting department'),
('c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'MF-015', 'TM', '+44 7945 678901', false, '2018-12-03', NULL),
('c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'MF-015', 'EB', 'info@westminsterps.co.uk', true, '2018-12-03', NULL),
('c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'MF-015', 'WA', '+44 7945 678901', false, '2018-12-03', NULL),
('c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'MF-015', 'WS', 'www.westminsterps.co.uk', false, '2018-12-03', NULL);

-- MF-016: Horizon Ventures Pte Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('d6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', 'MF-016', 'TO', '+65 6789 0123', true, '2015-06-18', NULL),
('d6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', 'MF-016', 'TM', '+65 9789 0123', false, '2015-06-18', NULL),
('d6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', 'MF-016', 'EB', 'info@horizonventures.sg', true, '2015-06-18', NULL),
('d6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', 'MF-016', 'WS', 'www.horizonventures.sg', false, '2015-06-18', NULL);

-- MF-017: Atlas Shipping BVI Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'MF-017', 'TO', '+1284 494 4567', true, '2019-04-22', NULL),
('e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'MF-017', 'TM', '+1284 340 4567', false, '2019-04-22', NULL),
('e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'MF-017', 'EB', 'ops@atlasshipping.bvi', true, '2019-04-22', NULL),
('e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'MF-017', 'WA', '+1284 340 4567', false, '2019-04-22', NULL),
('e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'MF-017', 'WS', 'www.atlasshipping.com', false, '2019-04-22', NULL);

-- MF-018: Meridian Finance Holdings Pte Ltd
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'MF-018', 'TO', '+65 6890 1234', true, '2023-08-15', NULL),
('f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'MF-018', 'TM', '+65 9890 1234', false, '2023-08-15', NULL),
('f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'MF-018', 'EB', 'contact@meridianfinance.sg', true, '2023-08-15', NULL),
('f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'MF-018', 'WA', '+65 9890 1234', false, '2023-08-15', NULL),
('f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'MF-018', 'WS', 'www.meridianfinance.sg', false, '2023-08-15', NULL);

-- Individual Masterfiles Contact Data

-- IND-001: Tan Wei Ming
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', 'IND-001', 'TM', '+65 9234 5678', true, '2020-01-15', 'Personal mobile'),
('0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', 'IND-001', 'EB', 'tanwm@gmail.com', true, '2020-01-15', 'Personal email'),
('0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', 'IND-001', 'WA', '+65 9234 5678', false, '2020-01-15', NULL);

-- IND-002: Wong Lai Kuen
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('7371dd21-3e83-43ab-9bd5-aae2210eb996', 'IND-002', 'TM', '+65 9345 6789', true, '2019-06-20', 'Personal mobile'),
('7371dd21-3e83-43ab-9bd5-aae2210eb996', 'IND-002', 'EB', 'wonglk@hotmail.com', true, '2019-06-20', 'Personal email'),
('7371dd21-3e83-43ab-9bd5-aae2210eb996', 'IND-002', 'WA', '+65 9345 6789', false, '2019-06-20', NULL);

-- IND-003: James Robert Thompson
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('5700b178-9df5-4bc8-b1ac-2bfe0cb79f80', 'IND-003', 'TM', '+44 7956 789012', true, '2018-03-10', 'Personal mobile'),
('5700b178-9df5-4bc8-b1ac-2bfe0cb79f80', 'IND-003', 'EB', 'james.thompson@gmail.com', true, '2018-03-10', 'Personal email');

-- IND-004: Michael Chen
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('2c2b4bce-b1c2-4312-836e-7fbe5349a48f', 'IND-004', 'TM', '+852 9678 9012', true, '2021-02-14', 'Personal mobile'),
('2c2b4bce-b1c2-4312-836e-7fbe5349a48f', 'IND-004', 'EB', 'michael.chen.hk@yahoo.com', true, '2021-02-14', 'Personal email'),
('2c2b4bce-b1c2-4312-836e-7fbe5349a48f', 'IND-004', 'WA', '+852 9678 9012', false, '2021-02-14', NULL);

-- IND-005: Lim Mei Ling
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('0f5e109a-5bb1-496e-816f-674586259a5c', 'IND-005', 'TM', '+65 9456 7890', true, '2022-05-18', 'Personal mobile'),
('0f5e109a-5bb1-496e-816f-674586259a5c', 'IND-005', 'EB', 'meiling.lim@outlook.com', true, '2022-05-18', 'Personal email'),
('0f5e109a-5bb1-496e-816f-674586259a5c', 'IND-005', 'WA', '+65 9456 7890', false, '2022-05-18', NULL);

-- IND-006: Raj Kumar Patel
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('27dfbb0c-ec1c-4d3b-bab4-753da207190f', 'IND-006', 'TM', '+65 9567 8901', true, '2020-09-22', 'Personal mobile'),
('27dfbb0c-ec1c-4d3b-bab4-753da207190f', 'IND-006', 'EB', 'raj.patel@gmail.com', true, '2020-09-22', 'Personal email');

-- IND-007: Chan Siu Fong
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('eadaf9db-a5a7-4d96-9778-bc6d4af51cb5', 'IND-007', 'TM', '+852 9789 0123', true, '2019-11-30', 'Personal mobile'),
('eadaf9db-a5a7-4d96-9778-bc6d4af51cb5', 'IND-007', 'EB', 'chansf@gmail.com', true, '2019-11-30', 'Personal email'),
('eadaf9db-a5a7-4d96-9778-bc6d4af51cb5', 'IND-007', 'WA', '+852 9789 0123', false, '2019-11-30', NULL);

-- IND-008: Ng Xiao Wei
INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, remarks) VALUES
('ace1ad6c-9188-4371-9f64-1ee1cda17f7f', 'IND-008', 'TM', '+65 9678 9012', true, '2021-07-12', 'Personal mobile'),
('ace1ad6c-9188-4371-9f64-1ee1cda17f7f', 'IND-008', 'EB', 'ngxw88@hotmail.com', true, '2021-07-12', 'Personal email'),
('ace1ad6c-9188-4371-9f64-1ee1cda17f7f', 'IND-008', 'WA', '+65 9678 9012', false, '2021-07-12', NULL);