-- Non-destructive migration: adds nullable image_url column to courses if it does not exist.
-- Safe for Hostinger MySQL 8.0 and MariaDB; preserves all existing course rows.

SET @col_exists := (
  SELECT COUNT(*)
  FROM INFORMATION_SCHEMA.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'courses'
    AND COLUMN_NAME = 'image_url'
);

SET @ddl := IF(
  @col_exists = 0,
  'ALTER TABLE courses ADD COLUMN image_url VARCHAR(500) NULL AFTER badge',
  'SELECT ''Column courses.image_url already exists'' AS status'
);

PREPARE stmt FROM @ddl;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
