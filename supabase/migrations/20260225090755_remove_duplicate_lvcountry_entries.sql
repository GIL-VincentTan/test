
/*
  # Remove Duplicate LvCountry Entries

  ## Summary
  The LvCountry lookup table has duplicate country entries - a first set with sort_order 1-10
  and a second set with sort_order 20-90. This migration:

  1. Reassigns all masterfile foreign key references from the duplicate entries (sort_order 20-90)
     to the canonical entries (sort_order 1-10).
  2. Deletes the duplicate lookup_values entries.

  ## Duplicate Mapping
  - HK Hong Kong (sort_order 20) → canonical HK (sort_order 4)
  - BVI British Virgin Islands (sort_order 30) → canonical BVI (sort_order 2)
  - UK United Kingdom (sort_order 40) → canonical GB (sort_order 7)
  - US United States (sort_order 50) → canonical US (sort_order 5)
  - MY Malaysia (sort_order 60) → canonical MY (sort_order 6)
  - CN China (sort_order 70) → canonical CN (sort_order 8)
  - KY Cayman Islands (sort_order 80) → canonical KY (sort_order 3)
*/

-- Step 1: Reassign jurisdiction_id references from duplicates to canonical entries
UPDATE masterfiles
SET jurisdiction_id = 'd0a5c32a-00d9-486c-a190-ba33680adac9'
WHERE jurisdiction_id = '6f79edfc-9f0e-41e6-aa15-25d1e39d17f0';

UPDATE masterfiles
SET jurisdiction_id = 'db2e399f-c39b-4d12-95e9-7e5338661d6f'
WHERE jurisdiction_id = 'e68292ff-784c-4da6-93f6-2e540132c896';

UPDATE masterfiles
SET jurisdiction_id = 'e37d5fc8-61b6-4c21-b51f-bc260bc884af'
WHERE jurisdiction_id = 'a65a0f27-d44d-46ab-8f04-502180801afb';

UPDATE masterfiles
SET jurisdiction_id = 'dc8658cf-c021-4691-8913-847f0f91c6f8'
WHERE jurisdiction_id = '6c851017-4cd8-4624-b418-79ae068432bd';

UPDATE masterfiles
SET jurisdiction_id = '8acb3ebf-d6b9-49bb-a82c-391a1e651d41'
WHERE jurisdiction_id = '6f49a664-05cb-4e52-a90f-75091dd9c2c8';

UPDATE masterfiles
SET jurisdiction_id = '09d22152-f587-4de4-9d2b-d3633b0eed62'
WHERE jurisdiction_id = '25a0dcf1-b985-461e-a4ea-2c480181919b';

UPDATE masterfiles
SET jurisdiction_id = '8658bfde-4530-499b-85d9-55cbb48805a3'
WHERE jurisdiction_id = '32fd23e3-8eaf-4c4b-8e88-df3fb898506e';

-- Step 2: Also check nationality_id references
UPDATE masterfiles
SET nationality_id = 'd0a5c32a-00d9-486c-a190-ba33680adac9'
WHERE nationality_id = '6f79edfc-9f0e-41e6-aa15-25d1e39d17f0';

UPDATE masterfiles
SET nationality_id = 'db2e399f-c39b-4d12-95e9-7e5338661d6f'
WHERE nationality_id = 'e68292ff-784c-4da6-93f6-2e540132c896';

UPDATE masterfiles
SET nationality_id = 'e37d5fc8-61b6-4c21-b51f-bc260bc884af'
WHERE nationality_id = 'a65a0f27-d44d-46ab-8f04-502180801afb';

UPDATE masterfiles
SET nationality_id = 'dc8658cf-c021-4691-8913-847f0f91c6f8'
WHERE nationality_id = '6c851017-4cd8-4624-b418-79ae068432bd';

UPDATE masterfiles
SET nationality_id = '8acb3ebf-d6b9-49bb-a82c-391a1e651d41'
WHERE nationality_id = '6f49a664-05cb-4e52-a90f-75091dd9c2c8';

UPDATE masterfiles
SET nationality_id = '09d22152-f587-4de4-9d2b-d3633b0eed62'
WHERE nationality_id = '25a0dcf1-b985-461e-a4ea-2c480181919b';

UPDATE masterfiles
SET nationality_id = '8658bfde-4530-499b-85d9-55cbb48805a3'
WHERE nationality_id = '32fd23e3-8eaf-4c4b-8e88-df3fb898506e';

-- Step 3: Delete the duplicate lookup_values entries (sort_order 20-90)
DELETE FROM lookup_values
WHERE id IN (
  '6f79edfc-9f0e-41e6-aa15-25d1e39d17f0',
  'e68292ff-784c-4da6-93f6-2e540132c896',
  'a65a0f27-d44d-46ab-8f04-502180801afb',
  '6c851017-4cd8-4624-b418-79ae068432bd',
  '6f49a664-05cb-4e52-a90f-75091dd9c2c8',
  '25a0dcf1-b985-461e-a4ea-2c480181919b',
  '32fd23e3-8eaf-4c4b-8e88-df3fb898506e'
);
