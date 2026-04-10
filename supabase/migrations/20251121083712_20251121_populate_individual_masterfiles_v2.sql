/*
  # Populate Individual Masterfile Sample Data
  
  Creates 8 individual masterfile records with realistic data
*/

DO $$
DECLARE
  v_individual_type_id uuid;
  v_active_status_id uuid;
  v_inactive_status_id uuid;
  v_sg_country_id uuid;
  v_hk_country_id uuid;
  v_uk_country_id uuid;
  v_us_country_id uuid;
  v_my_country_id uuid;
  v_low_risk_id uuid;
  v_medium_risk_id uuid;
  v_rm_john_id uuid;
  v_rm_sarah_id uuid;
  v_rm_lisa_id uuid;
BEGIN
  -- Get lookup values
  SELECT lv.id INTO v_individual_type_id FROM lookup_values lv JOIN lookup_tables lt ON lv.lookup_table_id = lt.id WHERE lt.table_name = 'LvMasterFileType' AND lv.code = 'I';
  SELECT lv.id INTO v_active_status_id FROM lookup_values lv JOIN lookup_tables lt ON lv.lookup_table_id = lt.id WHERE lt.table_name = 'LvMasterFileStatus' AND lv.code = 'A';
  SELECT lv.id INTO v_inactive_status_id FROM lookup_values lv JOIN lookup_tables lt ON lv.lookup_table_id = lt.id WHERE lt.table_name = 'LvMasterFileStatus' AND lv.code = 'I';
  SELECT lv.id INTO v_sg_country_id FROM lookup_values lv JOIN lookup_tables lt ON lv.lookup_table_id = lt.id WHERE lt.table_name = 'LvCountry' AND lv.code = 'SG';
  SELECT lv.id INTO v_hk_country_id FROM lookup_values lv JOIN lookup_tables lt ON lv.lookup_table_id = lt.id WHERE lt.table_name = 'LvCountry' AND lv.code = 'HK';
  SELECT lv.id INTO v_uk_country_id FROM lookup_values lv JOIN lookup_tables lt ON lv.lookup_table_id = lt.id WHERE lt.table_name = 'LvCountry' AND lv.code = 'UK';
  SELECT lv.id INTO v_us_country_id FROM lookup_values lv JOIN lookup_tables lt ON lv.lookup_table_id = lt.id WHERE lt.table_name = 'LvCountry' AND lv.code = 'US';
  SELECT lv.id INTO v_my_country_id FROM lookup_values lv JOIN lookup_tables lt ON lv.lookup_table_id = lt.id WHERE lt.table_name = 'LvCountry' AND lv.code = 'MY';
  SELECT lv.id INTO v_low_risk_id FROM lookup_values lv JOIN lookup_tables lt ON lv.lookup_table_id = lt.id WHERE lt.table_name = 'LvRiskRating' AND lv.code = 'L';
  SELECT lv.id INTO v_medium_risk_id FROM lookup_values lv JOIN lookup_tables lt ON lv.lookup_table_id = lt.id WHERE lt.table_name = 'LvRiskRating' AND lv.code = 'M';
  
  -- Get relationship managers
  SELECT id INTO v_rm_john_id FROM users WHERE email = 'john.smith@company.com';
  SELECT id INTO v_rm_sarah_id FROM users WHERE email = 'sarah.chen@company.com';
  SELECT id INTO v_rm_lisa_id FROM users WHERE email = 'lisa.wong@company.com';

  -- Insert Individual Masterfiles
  INSERT INTO masterfiles (
    code, name, full_legal_name, first_name, middle_name, last_name, chinese_name,
    master_file_type_id, status_id, jurisdiction_id, nationality_id,
    date_of_birth, client_since, office_email, office_telephone,
    risk_rating_id, relationship_manager_id, tags, data_completeness_score,
    notes, created_by, updated_by
  ) VALUES
  ('IND-001', 'Tan Wei Ming', 'Tan Wei Ming', 'Wei Ming', NULL, 'Tan', '陈伟明',
   v_individual_type_id, v_active_status_id, v_sg_country_id, v_sg_country_id,
   '1975-03-15', '2015-06-01', 'weiming.tan@email.sg', '+65 9123 4567',
   v_medium_risk_id, v_rm_john_id, '["Director", "Shareholder", "High Net Worth"]'::jsonb, 85,
   'Experienced business director with multiple directorships', 'System', 'System'),
  
  ('IND-002', 'Wong Lai Kuen', 'Wong Lai Kuen', 'Lai Kuen', NULL, 'Wong', '黄麗娟',
   v_individual_type_id, v_active_status_id, v_hk_country_id, v_hk_country_id,
   '1968-11-22', '2016-09-15', 'laikuen.wong@example.hk', '+852 9234 5678',
   v_low_risk_id, v_rm_sarah_id, '["High Net Worth", "Investor", "UBO"]'::jsonb, 90,
   'High net worth investor, beneficial owner of investment vehicles', 'System', 'System'),
  
  ('IND-003', 'James Robert Thompson', 'James Robert Thompson', 'James', 'Robert', 'Thompson', NULL,
   v_individual_type_id, v_inactive_status_id, v_uk_country_id, v_uk_country_id,
   '1982-07-08', '2018-03-20', 'james.thompson@oldmail.co.uk', '+44 7912 345678',
   v_low_risk_id, v_rm_john_id, '["Director", "Inactive"]'::jsonb, 70,
   'Former director, relocated to Australia in 2022', 'System', 'System'),
  
  ('IND-004', 'Michael Chen', 'Michael James Chen', 'Michael', 'James', 'Chen', '陈文杰',
   v_individual_type_id, v_active_status_id, v_us_country_id, v_us_country_id,
   '1980-05-12', '2019-11-30', 'michael.chen@usmail.com', '+1 650 123 4567',
   v_medium_risk_id, v_rm_sarah_id, '["UBO", "Shareholder", "Beneficial Owner"]'::jsonb, 88,
   'Ultimate beneficial owner of technology investment funds', 'System', 'System'),
  
  ('IND-005', 'Lim Mei Ling', 'Lim Mei Ling', 'Mei Ling', NULL, 'Lim', '林美玲',
   v_individual_type_id, v_active_status_id, v_my_country_id, v_my_country_id,
   '1985-09-18', '2020-04-15', 'meiling.lim@email.my', '+60 12 345 6789',
   v_low_risk_id, v_rm_lisa_id, '["Compliance Officer", "Corporate Secretary"]'::jsonb, 82,
   'Compliance officer for several regional entities', 'System', 'System'),
  
  ('IND-006', 'Raj Kumar Patel', 'Raj Kumar Patel', 'Raj', 'Kumar', 'Patel', NULL,
   v_individual_type_id, v_active_status_id, v_sg_country_id, v_sg_country_id,
   '1978-12-03', '2017-08-20', 'raj.patel@ventures.sg', '+65 9345 6789',
   v_medium_risk_id, v_rm_john_id, '["Entrepreneur", "Director", "Shareholder"]'::jsonb, 87,
   'Serial entrepreneur in technology and real estate', 'System', 'System'),
  
  ('IND-007', 'Chan Siu Fong', 'Chan Siu Fong', 'Siu Fong', NULL, 'Chan', '陳小鳳',
   v_individual_type_id, v_active_status_id, v_hk_country_id, v_hk_country_id,
   '1992-04-25', '2021-02-10', 'siufong.chan@email.hk', '+852 9456 7890',
   v_low_risk_id, v_rm_sarah_id, '["Trust Beneficiary", "Family Office"]'::jsonb, 80,
   'Beneficiary of family trust structures', 'System', 'System'),
  
  ('IND-008', 'Ng Xiao Wei', 'Ng Xiao Wei', 'Xiao Wei', NULL, 'Ng', '黄晓薇',
   v_individual_type_id, v_active_status_id, v_sg_country_id, v_sg_country_id,
   '1995-08-30', '2023-06-01', 'xiaowei.ng@professional.sg', '+65 9567 8901',
   v_medium_risk_id, v_rm_lisa_id, '["Professional", "Nominee Director"]'::jsonb, 75,
   'Qualified professional serving as nominee director', 'System', 'System')
  ON CONFLICT (code) DO NOTHING;

  -- Create contacts for individuals
  INSERT INTO contacts (entity_type, entity_id, contact_type, salutation, first_name, last_name, chinese_name, position, office_phone, mobile_phone, email, is_primary, is_active)
  SELECT 'Masterfile', m.id, 'Primary Contact', 'Mr.', 'Wei Ming', 'Tan', '陈伟明', 'Self', '+65 6123 4567', '+65 9123 4567', 'weiming.tan@email.sg', true, true
  FROM masterfiles m WHERE m.code = 'IND-001';
  
  INSERT INTO contacts (entity_type, entity_id, contact_type, salutation, first_name, last_name, chinese_name, position, office_phone, mobile_phone, email, is_primary, is_active)
  SELECT 'Masterfile', m.id, 'Primary Contact', 'Ms.', 'Lai Kuen', 'Wong', '黄麗娟', 'Self', '+852 2345 6789', '+852 9234 5678', 'laikuen.wong@example.hk', true, true
  FROM masterfiles m WHERE m.code = 'IND-002';
  
  INSERT INTO contacts (entity_type, entity_id, contact_type, salutation, first_name, last_name, position, office_phone, mobile_phone, email, is_primary, is_active)
  SELECT 'Masterfile', m.id, 'Primary Contact', 'Mr.', 'James', 'Thompson', 'Self', '+44 20 7123 4567', '+44 7912 345678', 'james.thompson@oldmail.co.uk', true, false
  FROM masterfiles m WHERE m.code = 'IND-003';
  
  INSERT INTO contacts (entity_type, entity_id, contact_type, salutation, first_name, last_name, chinese_name, position, office_phone, mobile_phone, email, is_primary, is_active)
  SELECT 'Masterfile', m.id, 'Primary Contact', 'Mr.', 'Michael', 'Chen', '陈文杰', 'Self', '+1 650 123 4567', '+1 650 123 4567', 'michael.chen@usmail.com', true, true
  FROM masterfiles m WHERE m.code = 'IND-004';
  
  INSERT INTO contacts (entity_type, entity_id, contact_type, salutation, first_name, last_name, chinese_name, position, office_phone, mobile_phone, email, is_primary, is_active)
  SELECT 'Masterfile', m.id, 'Primary Contact', 'Ms.', 'Mei Ling', 'Lim', '林美玲', 'Self', '+60 3 1234 5678', '+60 12 345 6789', 'meiling.lim@email.my', true, true
  FROM masterfiles m WHERE m.code = 'IND-005';
  
  INSERT INTO contacts (entity_type, entity_id, contact_type, salutation, first_name, middle_name, last_name, position, office_phone, mobile_phone, email, is_primary, is_active)
  SELECT 'Masterfile', m.id, 'Primary Contact', 'Mr.', 'Raj', 'Kumar', 'Patel', 'Self', '+65 6456 7890', '+65 9345 6789', 'raj.patel@ventures.sg', true, true
  FROM masterfiles m WHERE m.code = 'IND-006';
  
  INSERT INTO contacts (entity_type, entity_id, contact_type, salutation, first_name, last_name, chinese_name, position, office_phone, mobile_phone, email, is_primary, is_active)
  SELECT 'Masterfile', m.id, 'Primary Contact', 'Ms.', 'Siu Fong', 'Chan', '陳小鳳', 'Self', '+852 2567 8901', '+852 9456 7890', 'siufong.chan@email.hk', true, true
  FROM masterfiles m WHERE m.code = 'IND-007';
  
  INSERT INTO contacts (entity_type, entity_id, contact_type, salutation, first_name, last_name, chinese_name, position, office_phone, mobile_phone, email, is_primary, is_active)
  SELECT 'Masterfile', m.id, 'Primary Contact', 'Ms.', 'Xiao Wei', 'Ng', '黄晓薇', 'Self', '+65 6789 0123', '+65 9567 8901', 'xiaowei.ng@professional.sg', true, true
  FROM masterfiles m WHERE m.code = 'IND-008';

END $$;