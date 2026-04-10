/*
  # Update Relations rel_class Constraint

  ## Changes Made

  Update the CHECK constraint on relations.rel_class to match relationship_types.class values:
  - M: Masterfile Relations (Banks, Legal Advisors, Registered Agents, Tax Agents)
  - I: Internal Relations (Internal staff assignments)
  - O: Statutory Officers (Directors, Shareholders, Company Secretary, UBO, etc.)
  - E: Entity Relations (Auditors, etc.)

  Old constraint used 'S' which was incorrect. Now using 'O' to match relationship_types.
*/

-- Drop the old constraint
ALTER TABLE relations DROP CONSTRAINT IF EXISTS relations_rel_class_check;

-- Add the new constraint with correct values
ALTER TABLE relations
ADD CONSTRAINT relations_rel_class_check
CHECK (rel_class IN ('M', 'I', 'O', 'E'));