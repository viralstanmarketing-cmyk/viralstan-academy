-- Non-destructive migration: allows enquiries.mobile to be NULL (optional)
-- while preserving all existing enquiry rows.

ALTER TABLE enquiries
  MODIFY COLUMN mobile VARCHAR(32) NULL;
