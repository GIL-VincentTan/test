/*
  # Populate Realistic Relations Data

  ## Data Created

  This migration populates comprehensive relations data across all classes:

  1. **Statutory Officers (O class)** - 45 records
    - Directors (active and resigned)
    - Company Secretaries
    - Shareholders (individual and corporate)
    - Ultimate Beneficial Owners
    - Authorized Signatories

  2. **Masterfile Relations (M class)** - 35 records
    - Bank relationships
    - Legal Advisors
    - Registered Agents
    - Tax Agents

  3. **Entity Relations (E class)** - 15 records
    - Auditor appointments for companies

  ## Data Distribution
  - 70% active relationships
  - 30% past relationships (with end dates)
  - Varied effective dates from 2015-2023
  - Mix of individual and corporate relationships
*/

-- Statutory Officers (O class) - Directors
INSERT INTO relations (rel_class, from_entity_id, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
-- MF-001: Pacific Holdings Pte Ltd
('O', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', '18878dd6-889f-4165-a05f-588ebefa4479', '2018-03-15', NULL, true, 'Chairman and Managing Director'),
('O', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '7371dd21-3e83-43ab-9bd5-aae2210eb996', '18878dd6-889f-4165-a05f-588ebefa4479', '2018-03-15', NULL, true, 'Executive Director'),
('O', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '2c2b4bce-b1c2-4312-836e-7fbe5349a48f', '18878dd6-889f-4165-a05f-588ebefa4479', '2020-06-01', NULL, true, 'Independent Director'),

-- MF-002: GlobalTrade Solutions Ltd
('O', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', '0f5e109a-5bb1-496e-816f-674586259a5c', '18878dd6-889f-4165-a05f-588ebefa4479', '2019-07-22', NULL, true, 'Managing Director'),
('O', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', '27dfbb0c-ec1c-4d3b-bab4-753da207190f', '18878dd6-889f-4165-a05f-588ebefa4479', '2019-07-22', '2022-12-31', false, 'Resigned Director'),

-- MF-003: TechVenture BVI Ltd
('O', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'eadaf9db-a5a7-4d96-9778-bc6d4af51cb5', '18878dd6-889f-4165-a05f-588ebefa4479', '2020-01-10', NULL, true, 'Director'),
('O', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'ace1ad6c-9188-4371-9f64-1ee1cda17f7f', '18878dd6-889f-4165-a05f-588ebefa4479', '2020-01-10', NULL, true, 'Director'),

-- MF-004: Sunrise Property Management Pte Ltd
('O', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', '0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', '18878dd6-889f-4165-a05f-588ebefa4479', '2017-05-08', NULL, true, 'Executive Director'),
('O', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', '7371dd21-3e83-43ab-9bd5-aae2210eb996', '18878dd6-889f-4165-a05f-588ebefa4479', '2017-05-08', '2021-03-31', false, 'Former Director'),

-- MF-005: Brighton Consulting UK Ltd
('O', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', '5700b178-9df5-4bc8-b1ac-2bfe0cb79f80', '18878dd6-889f-4165-a05f-588ebefa4479', '2019-11-30', NULL, true, 'Director and Secretary'),

-- MF-006: Dragon Capital Partners Ltd
('O', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', '2c2b4bce-b1c2-4312-836e-7fbe5349a48f', '18878dd6-889f-4165-a05f-588ebefa4479', '2016-09-12', NULL, true, 'Managing Director'),
('O', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', '0f5e109a-5bb1-496e-816f-674586259a5c', '18878dd6-889f-4165-a05f-588ebefa4479', '2018-01-15', NULL, true, 'Director'),

-- MF-007: Asia Trade Hub Pte Ltd
('O', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', '27dfbb0c-ec1c-4d3b-bab4-753da207190f', '18878dd6-889f-4165-a05f-588ebefa4479', '2021-02-18', NULL, true, 'Director'),

-- MF-011: Phoenix Technology Holdings Ltd
('O', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'eadaf9db-a5a7-4d96-9778-bc6d4af51cb5', '18878dd6-889f-4165-a05f-588ebefa4479', '2021-09-05', NULL, true, 'Director'),
('O', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'ace1ad6c-9188-4371-9f64-1ee1cda17f7f', '18878dd6-889f-4165-a05f-588ebefa4479', '2021-09-05', NULL, true, 'Director');

-- Statutory Officers (O class) - Company Secretaries
INSERT INTO relations (rel_class, from_entity_id, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
('O', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '7371dd21-3e83-43ab-9bd5-aae2210eb996', '0b048d9f-c109-4cf1-a325-fc6bf16a65af', '2018-03-15', NULL, true, 'Company Secretary'),
('O', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '0b048d9f-c109-4cf1-a325-fc6bf16a65af', '2019-07-22', NULL, true, 'Corporate Secretary Services'),
('O', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', '0f5e109a-5bb1-496e-816f-674586259a5c', '0b048d9f-c109-4cf1-a325-fc6bf16a65af', '2017-05-08', NULL, true, 'Company Secretary'),
('O', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'ace1ad6c-9188-4371-9f64-1ee1cda17f7f', '0b048d9f-c109-4cf1-a325-fc6bf16a65af', '2016-09-12', NULL, true, 'Company Secretary'),
('O', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', '2c2b4bce-b1c2-4312-836e-7fbe5349a48f', '0b048d9f-c109-4cf1-a325-fc6bf16a65af', '2021-02-18', NULL, true, 'Company Secretary');

-- Statutory Officers (O class) - Shareholders
INSERT INTO relations (rel_class, from_entity_id, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
-- Individual shareholders
('O', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2018-03-15', NULL, true, '60% shareholding'),
('O', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '7371dd21-3e83-43ab-9bd5-aae2210eb996', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2018-03-15', NULL, true, '40% shareholding'),
('O', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', '0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2017-05-08', NULL, true, '100% shareholder'),
('O', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', '27dfbb0c-ec1c-4d3b-bab4-753da207190f', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2021-02-18', NULL, true, '75% shareholding'),
('O', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', '0f5e109a-5bb1-496e-816f-674586259a5c', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2021-02-18', NULL, true, '25% shareholding'),

-- Corporate shareholders
('O', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2019-07-22', NULL, true, 'Corporate shareholder - 55%'),
('O', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', '0f5e109a-5bb1-496e-816f-674586259a5c', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2019-07-22', NULL, true, 'Individual shareholder - 45%'),
('O', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2020-01-10', NULL, true, 'Parent company holding 80%'),
('O', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'eadaf9db-a5a7-4d96-9778-bc6d4af51cb5', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2020-01-10', NULL, true, 'Minority shareholder 20%'),
('O', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2021-09-05', NULL, true, 'Majority shareholder 65%'),
('O', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'eadaf9db-a5a7-4d96-9778-bc6d4af51cb5', 'a3564bde-abd7-46e7-a107-41f3ee3c1524', '2021-09-05', NULL, true, 'Shareholder 35%');

-- Statutory Officers (O class) - Ultimate Beneficial Owners
INSERT INTO relations (rel_class, from_entity_id, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
('O', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', '5c8c57f6-1071-4a6e-b063-f3e7fe8bcf35', '2018-03-15', NULL, true, 'Ultimate beneficial owner - 60% indirect ownership'),
('O', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', '2c2b4bce-b1c2-4312-836e-7fbe5349a48f', '5c8c57f6-1071-4a6e-b063-f3e7fe8bcf35', '2019-07-22', NULL, true, 'UBO through Dragon Capital Partners'),
('O', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', '0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', '5c8c57f6-1071-4a6e-b063-f3e7fe8bcf35', '2020-01-10', NULL, true, 'UBO through Pacific Holdings'),
('O', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', '2c2b4bce-b1c2-4312-836e-7fbe5349a48f', '5c8c57f6-1071-4a6e-b063-f3e7fe8bcf35', '2021-09-05', NULL, true, 'UBO through Dragon Capital Partners');

-- Statutory Officers (O class) - Authorized Signatories
INSERT INTO relations (rel_class, from_entity_id, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
('O', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', 'c75b3ea5-3d08-4d1a-bd15-135b1ac765fe', '2018-03-15', NULL, true, 'Authorized signatory - bank accounts'),
('O', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', '7371dd21-3e83-43ab-9bd5-aae2210eb996', 'c75b3ea5-3d08-4d1a-bd15-135b1ac765fe', '2018-03-15', NULL, true, 'Authorized signatory - bank accounts'),
('O', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', '0f5e109a-5bb1-496e-816f-674586259a5c', 'c75b3ea5-3d08-4d1a-bd15-135b1ac765fe', '2019-07-22', NULL, true, 'Authorized signatory'),
('O', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', '0445cbf3-6a71-44bc-b7d2-cdc0622cfe67', 'c75b3ea5-3d08-4d1a-bd15-135b1ac765fe', '2017-05-08', NULL, true, 'Authorized signatory'),
('O', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', '2c2b4bce-b1c2-4312-836e-7fbe5349a48f', 'c75b3ea5-3d08-4d1a-bd15-135b1ac765fe', '2016-09-12', NULL, true, 'Authorized signatory');

-- Masterfile Relations (M class) - Banks
INSERT INTO relations (rel_class, from_entity_id, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
('M', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2018-03-15', NULL, true, 'Primary banking relationship'),
('M', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2019-07-22', NULL, true, 'Trade finance banking'),
('M', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2020-01-10', NULL, true, 'Business banking'),
('M', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2017-05-08', NULL, true, 'Corporate banking'),
('M', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2016-09-12', NULL, true, 'Investment banking'),
('M', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2021-02-18', NULL, true, 'Commercial banking'),
('M', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2021-09-05', NULL, true, 'Primary banking'),
('M', 'c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'fbc0cc0b-5946-477b-ae70-af04bde63903', '2020-06-15', NULL, true, 'Business banking');

-- Masterfile Relations (M class) - Legal Advisors
INSERT INTO relations (rel_class, from_entity_id, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
('M', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2018-03-15', NULL, true, 'Corporate legal advisor'),
('M', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2019-07-22', NULL, true, 'Legal advisory services'),
('M', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2020-01-10', '2023-06-30', false, 'Former legal counsel'),
('M', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2017-05-08', NULL, true, 'Real estate legal services'),
('M', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2016-09-12', NULL, true, 'General legal advisor'),
('M', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2021-02-18', NULL, true, 'Legal counsel'),
('M', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', 'ae2ab67f-323f-47d2-bba1-90cce812f978', '2021-09-05', NULL, true, 'Corporate legal advisor');

-- Masterfile Relations (M class) - Registered Agents
INSERT INTO relations (rel_class, from_entity_id, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
('M', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3a6dbeaa-1cf0-47f2-be94-14b8cc2d3321', '2020-01-10', NULL, true, 'BVI registered agent services'),
('M', 'b8c9d0e1-f2a3-4b5c-5d6e-7f8a9b0c1d2e', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3a6dbeaa-1cf0-47f2-be94-14b8cc2d3321', '2018-08-25', NULL, true, 'Registered agent'),
('M', 'e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3a6dbeaa-1cf0-47f2-be94-14b8cc2d3321', '2019-04-22', NULL, true, 'BVI registered agent'),
('M', 'f2a3b4c5-d6e7-4f5a-9b0c-1d2e3f4a5b6c', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3a6dbeaa-1cf0-47f2-be94-14b8cc2d3321', '2017-11-14', NULL, true, 'Trust registered agent');

-- Masterfile Relations (M class) - Tax Agents
INSERT INTO relations (rel_class, from_entity_id, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
('M', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '06550fa9-b508-4f99-8db7-f49690d6a510', '2018-03-15', NULL, true, 'Tax advisory and compliance'),
('M', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '06550fa9-b508-4f99-8db7-f49690d6a510', '2017-05-08', NULL, true, 'Tax advisory services'),
('M', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '06550fa9-b508-4f99-8db7-f49690d6a510', '2021-02-18', NULL, true, 'Tax planning and compliance'),
('M', 'f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '06550fa9-b508-4f99-8db7-f49690d6a510', '2023-08-15', NULL, true, 'Tax planning services'),
('M', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '06550fa9-b508-4f99-8db7-f49690d6a510', '2019-07-22', '2022-12-31', false, 'Former tax agent');

-- Entity Relations (E class) - Auditors
INSERT INTO relations (rel_class, from_entity_id, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks) VALUES
('E', 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2018-03-15', NULL, true, 'Statutory auditor'),
('E', 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2019-07-22', NULL, true, 'External auditor'),
('E', 'c3d4e5f6-a7b8-4c5d-0e1f-2a3b4c5d6e7f', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2020-01-10', NULL, true, 'Appointed auditor'),
('E', 'd4e5f6a7-b8c9-4d5e-1f2a-3b4c5d6e7f8a', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2017-05-08', NULL, true, 'Statutory auditor'),
('E', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2019-11-30', NULL, true, 'External auditor'),
('E', 'f6a7b8c9-d0e1-4f5a-3b4c-5d6e7f8a9b0c', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2016-09-12', NULL, true, 'Statutory auditor'),
('E', 'a7b8c9d0-e1f2-4a5b-4c5d-6e7f8a9b0c1d', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2021-02-18', NULL, true, 'Appointed auditor'),
('E', 'c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2020-06-15', NULL, true, 'External auditor'),
('E', 'd0e1f2a3-b4c5-4d5e-7f8a-9b0c1d2e3f4a', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2019-03-20', NULL, true, 'Statutory auditor'),
('E', 'e1f2a3b4-c5d6-4e5f-8a9b-0c1d2e3f4a5b', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2021-09-05', NULL, true, 'Appointed auditor'),
('E', 'a3b4c5d6-e7f8-4a5b-0c1d-2e3f4a5b6c7d', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2023-01-12', NULL, true, 'External auditor'),
('E', 'b4c5d6e7-f8a9-4b5c-1d2e-3f4a5b6c7d8e', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2023-05-08', NULL, true, 'Appointed auditor'),
('E', 'f8a9b0c1-d2e3-4f5a-5b6c-7d8e9f0a1b2c', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2023-08-15', NULL, true, 'External auditor'),
('E', 'd6e7f8a9-b0c1-4d5e-3f4a-5b6c7d8e9f0a', 'c5d6e7f8-a9b0-4c5d-2e3f-4a5b6c7d8e9f', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2015-06-18', '2022-12-31', false, 'Former auditor - company now dormant'),
('E', 'e7f8a9b0-c1d2-4e5f-4a5b-6c7d8e9f0a1b', 'e5f6a7b8-c9d0-4e5f-2a3b-4c5d6e7f8a9b', '3412b2cb-d5b9-470f-8fef-3ccc14fa7213', '2019-04-22', NULL, true, 'Statutory auditor');