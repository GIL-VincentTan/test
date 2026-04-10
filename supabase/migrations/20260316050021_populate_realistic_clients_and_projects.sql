/*
  # Populate Realistic Client and Project Data

  1. New Data
    - 15 new Client masterfiles (code CL-011 to CL-025) with varied categories, jurisdictions, risk ratings
    - 12 new Project masterfiles (code PRJ-009 to PRJ-020) with varied categories and statuses
    - All records include full contact details, notes, and industry sectors

  2. Updates
    - Fills in missing jurisdiction, risk_rating, industry_sector, and notes on existing client/project records

  3. Important Notes
    - Uses realistic company names based in Singapore/Asia Pacific region
    - Includes a mix of Corporate, Individual, Fund, and Trust client types
    - Projects span diverse industries: real estate, technology, healthcare, finance, etc.
    - Includes both active and inactive statuses for realistic filtering
*/

-- Update existing clients with missing fields
UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'M', industry_sector = 'Investment Management', notes = 'Long-standing corporate client with diversified portfolio across APAC'
WHERE code = 'CL-003' AND master_file_type = 'L';

UPDATE masterfiles SET jurisdiction = 'GB', risk_rating = 'L', industry_sector = 'Private Client', notes = 'High net worth individual based in London'
WHERE code = 'CL-004' AND master_file_type = 'L';

UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'M', industry_sector = 'Investment Management', notes = 'Boutique investment firm specializing in Southeast Asian markets'
WHERE code = 'CL-005' AND master_file_type = 'L';

UPDATE masterfiles SET jurisdiction = 'US', risk_rating = 'L', industry_sector = 'Private Client', notes = 'US-based individual client, tech entrepreneur'
WHERE code = 'CL-006' AND master_file_type = 'L';

UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'M', industry_sector = 'Venture Capital', notes = 'Early-stage venture capital fund focused on deep tech'
WHERE code = 'CL-007' AND master_file_type = 'L';

UPDATE masterfiles SET jurisdiction = 'GB', risk_rating = 'L', industry_sector = 'Private Client', notes = 'British national, wealth management client since 2022'
WHERE code = 'CL-008' AND master_file_type = 'L';

UPDATE masterfiles SET jurisdiction = 'HK', risk_rating = 'M', industry_sector = 'Trading & Distribution', notes = 'Regional trading house with presence in Hong Kong and Singapore'
WHERE code = 'CL-009' AND master_file_type = 'L';

UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'H', industry_sector = 'Private Client', notes = 'Russian national residing in Singapore, enhanced due diligence applied'
WHERE code = 'CL-010' AND master_file_type = 'L';

-- Insert 15 new Clients
INSERT INTO masterfiles (code, name, full_legal_name, master_file_type, category, status, client_since, primary_contact_person, office_telephone, office_email, jurisdiction, risk_rating, industry_sector, notes, website, billing_entity, billing_contact)
VALUES
('CL-011', 'Temasek Capital Partners', 'Temasek Capital Partners Pte Ltd', 'L', 'Corporate', 'A', '2015-03-10', 'Andrew Lim', '+65 6234 8800', 'andrew.lim@temasekcp.com', 'SG', 'L', 'Private Equity', 'Large-scale PE firm managing USD 2.5B AUM across Southeast Asia', 'www.temasekcp.com', 'Temasek Capital Partners Pte Ltd', 'Finance Department'),

('CL-012', 'Straits Heritage Trust', 'The Straits Heritage Charitable Trust', 'L', 'Trust', 'A', '2017-08-22', 'Margaret Koh', '+65 6345 9900', 'margaret.koh@straitstrust.org', 'SG', 'L', 'Charitable Trust', 'Family charitable trust established for heritage preservation in Southeast Asia', 'www.straitstrust.org', 'The Straits Heritage Charitable Trust', 'Margaret Koh'),

('CL-013', 'Chen Wei Holdings', 'Chen Wei Holdings (BVI) Limited', 'L', 'Corporate', 'A', '2019-05-14', 'Chen Wei Ming', '+852 3456 7890', 'weiming@chenweiholdings.com', 'BVI', 'H', 'Real Estate', 'BVI holding company for Greater China real estate investments. Enhanced monitoring due to complex ownership structure.', 'www.chenweiholdings.com', 'Chen Wei Holdings (BVI) Limited', 'Accounting Dept'),

('CL-014', 'Nusantara Growth Fund', 'Nusantara Growth Fund LP', 'L', 'Fund', 'A', '2020-01-15', 'Dr. Arif Rahman', '+65 6456 1100', 'arif.rahman@nusantaragrowth.com', 'KY', 'M', 'Growth Equity', 'Cayman-domiciled growth equity fund focused on Indonesia and Malaysia', 'www.nusantaragrowth.com', 'Nusantara Growth Fund LP', 'Fund Administration'),

('CL-015', 'Yamamoto & Associates', 'Yamamoto & Associates KK', 'L', 'Corporate', 'A', '2018-11-30', 'Kenji Yamamoto', '+81 3 5678 9012', 'kenji@yamamoto-assoc.co.jp', 'JP', 'L', 'Professional Services', 'Japanese law firm with regional practice in cross-border M&A transactions', 'www.yamamoto-assoc.co.jp', 'Yamamoto & Associates KK', 'Accounts Receivable'),

('CL-016', 'Isabelle Dubois', 'Isabelle Marie Dubois', 'L', 'Individual', 'A', '2021-06-08', 'Isabelle Dubois', '+41 22 345 6789', 'isabelle.dubois@privatemail.ch', 'CH', 'M', 'Private Client', 'Swiss-based UHNW individual, family wealth structuring client. Portfolio includes European real estate and venture investments.', NULL, NULL, NULL),

('CL-017', 'Emerald Bay Capital', 'Emerald Bay Capital Management Pte Ltd', 'L', 'Corporate', 'A', '2016-09-05', 'Michael Goh', '+65 6567 2200', 'michael.goh@emeraldbay.com', 'SG', 'L', 'Asset Management', 'MAS-licensed fund management company specializing in Asian fixed income', 'www.emeraldbay.com', 'Emerald Bay Capital Management Pte Ltd', 'Finance Team'),

('CL-018', 'Golden Dragon Family Trust', 'The Golden Dragon Family Trust', 'L', 'Trust', 'A', '2014-12-01', 'Patricia Tan', '+65 6678 3300', 'patricia.tan@gdtrust.com', 'SG', 'M', 'Family Trust', 'Multi-generational family trust for the Tan family. Assets include Singapore and Hong Kong property, listed equities, and private investments.', NULL, 'The Golden Dragon Family Trust', 'Patricia Tan'),

('CL-019', 'Rajesh Krishnamurthy', 'Rajesh Venkataraman Krishnamurthy', 'L', 'Individual', 'A', '2022-04-18', 'Rajesh Krishnamurthy', '+65 9876 5432', 'rajesh.k@personalmail.com', 'SG', 'L', 'Private Client', 'Indian-born Singapore PR, senior executive at a multinational corporation', NULL, NULL, NULL),

('CL-020', 'Mandarin Shipping Group', 'Mandarin Shipping Group Limited', 'L', 'Corporate', 'A', '2013-07-25', 'Captain Tan Beng Hock', '+65 6789 4400', 'bh.tan@mandarinshipping.com', 'HK', 'H', 'Maritime & Shipping', 'International shipping conglomerate with fleet of 45 vessels. Enhanced due diligence due to sanctioned jurisdiction port calls.', 'www.mandarinshipping.com', 'Mandarin Shipping Group Limited', 'Treasury Department'),

('CL-021', 'Orchid Wealth Advisors', 'Orchid Wealth Advisors Pte Ltd', 'L', 'Corporate', 'I', '2016-02-14', 'Vanessa Low', '+65 6890 5500', 'vanessa.low@orchidwealth.com', 'SG', 'L', 'Wealth Advisory', 'Formerly active wealth advisory firm. Client relationship ended Dec 2024. Records retained for regulatory compliance.', 'www.orchidwealth.com', 'Orchid Wealth Advisors Pte Ltd', 'Vanessa Low'),

('CL-022', 'Bamboo Innovation Fund', 'Bamboo Innovation Fund Ltd', 'L', 'Fund', 'A', '2021-10-01', 'Dr. Angela Liu', '+65 6901 6600', 'angela.liu@bamboofund.com', 'KY', 'M', 'Venture Capital', 'Cayman-domiciled VC fund targeting Series A/B climate tech and sustainability startups across APAC', 'www.bamboofund.com', 'Bamboo Innovation Fund Ltd', 'Fund Admin Team'),

('CL-023', 'William Hargreaves', 'William Charles Hargreaves', 'L', 'Individual', 'A', '2020-08-12', 'William Hargreaves', '+44 20 7890 1234', 'w.hargreaves@email.co.uk', 'GB', 'L', 'Private Client', 'UK-based retired banker, long-term Singapore property investor', NULL, NULL, NULL),

('CL-024', 'Pinnacle Real Estate Trust', 'Pinnacle Real Estate Investment Trust', 'L', 'Trust', 'A', '2018-03-20', 'Jason Ng', '+65 6012 7700', 'jason.ng@pinnaclereit.com', 'SG', 'L', 'Real Estate Investment', 'Singapore-listed REIT with commercial and industrial property portfolio valued at SGD 1.8B', 'www.pinnaclereit.com', 'Pinnacle Real Estate Investment Trust', 'Investor Relations'),

('CL-025', 'Tanaka Pharmaceuticals', 'Tanaka Pharmaceuticals Asia Pacific Pte Ltd', 'L', 'Corporate', 'A', '2019-06-10', 'Yuki Tanaka', '+65 6123 8800', 'yuki.tanaka@tanakapharm.com', 'SG', 'L', 'Healthcare & Pharmaceuticals', 'Regional headquarters of Japanese pharmaceutical company. Operations across 8 APAC countries.', 'www.tanakapharm.com', 'Tanaka Pharmaceuticals Asia Pacific Pte Ltd', 'Regional Finance')
ON CONFLICT (code) DO NOTHING;

-- Insert 12 new Projects
INSERT INTO masterfiles (code, name, full_legal_name, master_file_type, category, status, client_since, primary_contact_person, office_telephone, office_email, jurisdiction, risk_rating, industry_sector, notes)
VALUES
('PRJ-009', 'Tuas Mega Port Expansion', 'Tuas Mega Port Phase 3 Expansion Project', 'R', 'Infrastructure', 'A', '2022-06-15', 'Eng. Lee Kuan Wee', '+65 6234 9001', 'kuanwee.lee@tuasport.gov.sg', 'SG', 'L', 'Maritime Infrastructure', 'Phase 3 expansion of Singapore Tuas mega port facility. SGD 3.2B government-backed infrastructure project.'),

('PRJ-010', 'Changi Business Park Tower', 'Changi Business Park Premium Office Tower', 'R', 'Real Estate', 'A', '2021-09-01', 'Alan Wong', '+65 6345 9002', 'alan.wong@changibptower.com', 'SG', 'L', 'Commercial Real Estate', 'Grade A premium office tower development in Changi Business Park. 42 storeys, targeting tech MNC tenants.'),

('PRJ-011', 'ASEAN Digital Payments', 'ASEAN Cross-Border Digital Payments Initiative', 'R', 'Technology', 'A', '2023-01-20', 'Priya Sharma', '+65 6456 9003', 'priya.sharma@aseanpay.com', 'SG', 'M', 'FinTech', 'Multi-country digital payments infrastructure connecting Singapore, Thailand, Indonesia, and Philippines.'),

('PRJ-012', 'Sentosa Wellness Retreat', 'Sentosa Integrated Wellness & Spa Retreat', 'R', 'Hospitality', 'A', '2022-11-10', 'Dr. Helena Soh', '+65 6567 9004', 'helena.soh@sentosawellness.com', 'SG', 'L', 'Healthcare & Hospitality', 'Luxury wellness and medical spa resort on Sentosa Island. Joint venture with a Japanese wellness group.'),

('PRJ-013', 'Carbon Credit Exchange', 'Asia Pacific Carbon Credit Exchange Platform', 'R', 'Energy', 'A', '2023-04-05', 'Thomas Koh', '+65 6678 9005', 'thomas.koh@apcarbonex.com', 'SG', 'M', 'Sustainability', 'Regional carbon credit trading platform. Partnership with MAS sandbox for green finance innovation.'),

('PRJ-014', 'Vietnam Manufacturing Park', 'Binh Duong Industrial Manufacturing Park', 'R', 'Manufacturing', 'A', '2020-07-22', 'Nguyen Van Thanh', '+84 28 3456 7890', 'vanthanh@binhduongpark.vn', 'SG', 'H', 'Industrial', 'Joint venture industrial park in Binh Duong province, Vietnam. Enhanced due diligence for cross-border exposure.'),

('PRJ-015', 'Autonomous Vehicle Testbed', 'Singapore Autonomous Vehicle Testing Ground', 'R', 'Technology', 'C', '2019-02-14', 'Dr. Kevin Ong', '+65 6789 9006', 'kevin.ong@avtestbed.sg', 'SG', 'L', 'Autonomous Vehicles', 'Completed autonomous vehicle testing facility in one-north. Successfully handed over to operator Dec 2024.'),

('PRJ-016', 'Heritage Conservation Fund', 'Straits Heritage Conservation Fund', 'R', 'Conservation', 'A', '2021-05-30', 'Prof. Tan Soo Lin', '+65 6890 9007', 'soolin.tan@heritageconservation.sg', 'SG', 'L', 'Heritage Conservation', 'Fund for preservation and restoration of heritage buildings in the Civic District and Chinatown.'),

('PRJ-017', 'Data Center Campus Jurong', 'Jurong Hyperscale Data Center Campus', 'R', 'Technology', 'A', '2022-03-18', 'Mark Chen', '+65 6901 9008', 'mark.chen@jurongdc.com', 'SG', 'L', 'Data Infrastructure', 'Hyperscale data center campus development. 60MW IT load capacity across 3 buildings. Partnership with global cloud provider.'),

('PRJ-018', 'Cross-Border Wealth Platform', 'APAC Cross-Border Wealth Management Platform', 'R', 'Finance', 'A', '2023-07-01', 'Amanda Teo', '+65 6012 9009', 'amanda.teo@xbwealth.com', 'SG', 'M', 'WealthTech', 'Digital wealth management platform for cross-border investments across SG, HK, and Switzerland.'),

('PRJ-019', 'Johor-Singapore Rail Link', 'Johor Bahru-Singapore Rapid Transit System', 'R', 'Infrastructure', 'I', '2018-10-15', 'Eng. Ahmad Razak', '+60 7 234 5678', 'ahmad.razak@jsgrtl.my', 'SG', 'M', 'Transport Infrastructure', 'Cross-border rail transit project. Currently on hold pending bilateral discussions. Regulatory status under review.'),

('PRJ-020', 'Agri-Tech Innovation Centre', 'Singapore Agri-Technology Innovation Centre', 'R', 'Agriculture', 'A', '2022-12-01', 'Dr. Chua Bee Lian', '+65 6123 9010', 'beelian.chua@agritechsg.com', 'SG', 'L', 'AgriTech', 'Vertical farming and food technology innovation center. Supported by SFA and Enterprise Singapore.')
ON CONFLICT (code) DO NOTHING;

-- Update existing projects with missing jurisdiction, risk rating and industry sector
UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'M', industry_sector = 'Mixed-Use Real Estate' WHERE code = 'PRJ-001' AND master_file_type = 'R';
UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'L', industry_sector = 'Renewable Energy' WHERE code = 'PRJ-002' AND master_file_type = 'R';
UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'M', industry_sector = 'Financial Technology' WHERE code = 'PRJ-003' AND master_file_type = 'R';
UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'L', industry_sector = 'Hospitality & Tourism' WHERE code = 'PRJ-004' AND master_file_type = 'R';
UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'L', industry_sector = 'Smart Infrastructure' WHERE code = 'PRJ-005' AND master_file_type = 'R';
UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'L', industry_sector = 'Biotechnology' WHERE code = 'PRJ-006' AND master_file_type = 'R';
UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'L', industry_sector = 'Logistics & Supply Chain' WHERE code = 'PRJ-007' AND master_file_type = 'R';
UPDATE masterfiles SET jurisdiction = 'SG', risk_rating = 'L', industry_sector = 'Education' WHERE code = 'PRJ-008' AND master_file_type = 'R';
