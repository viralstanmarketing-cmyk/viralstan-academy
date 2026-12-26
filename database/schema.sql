-- Viralstan Academy MySQL Schema (Hostinger MySQL 8 / MariaDB compatible)
-- Non-destructive: uses CREATE TABLE IF NOT EXISTS so existing data is preserved.

CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR(64) NOT NULL,
  slug VARCHAR(140) NOT NULL,
  name VARCHAR(120) NOT NULL,
  short_label VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_categories_slug (slug),
  KEY idx_categories_order (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS courses (
  id VARCHAR(64) NOT NULL,
  slug VARCHAR(160) NOT NULL,
  title VARCHAR(160) NOT NULL,
  short_summary VARCHAR(400) NOT NULL,
  description TEXT NOT NULL,
  category_id VARCHAR(64) NOT NULL,
  duration VARCHAR(80) NOT NULL,
  mode ENUM('ONLINE', 'CLASSROOM', 'HYBRID') NOT NULL DEFAULT 'HYBRID',
  fee VARCHAR(100) NOT NULL,
  level VARCHAR(80) NOT NULL DEFAULT 'Beginner to Advanced',
  badge VARCHAR(60) NULL,
  image_url VARCHAR(500) NULL,
  outcomes JSON NOT NULL,
  syllabus JSON NOT NULL,
  faqs JSON NOT NULL,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_courses_slug (slug),
  KEY idx_courses_category (category_id),
  KEY idx_courses_pub_feat (is_published, is_featured),
  KEY idx_courses_order (sort_order),
  CONSTRAINT fk_courses_category
    FOREIGN KEY (category_id) REFERENCES categories (id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS enquiries (
  id VARCHAR(64) NOT NULL,
  name VARCHAR(120) NOT NULL,
  mobile VARCHAR(32) NULL,
  email VARCHAR(191) NOT NULL,
  city VARCHAR(100) NOT NULL,
  course_id VARCHAR(64) NULL,
  course_name VARCHAR(160) NOT NULL,
  message TEXT NULL,
  source_page VARCHAR(255) NULL,
  status ENUM('NEW', 'CONTACTED', 'ENROLLED') NOT NULL DEFAULT 'NEW',
  notes TEXT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  KEY idx_enquiries_status (status),
  KEY idx_enquiries_created (created_at),
  KEY idx_enquiries_course (course_id),
  CONSTRAINT fk_enquiries_course
    FOREIGN KEY (course_id) REFERENCES courses (id)
    ON DELETE SET NULL
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS posts (
  id VARCHAR(64) NOT NULL,
  slug VARCHAR(191) NOT NULL,
  title VARCHAR(200) NOT NULL,
  excerpt VARCHAR(500) NOT NULL,
  content LONGTEXT NOT NULL,
  category VARCHAR(80) NOT NULL,
  author_name VARCHAR(100) NOT NULL,
  read_time VARCHAR(40) NOT NULL DEFAULT '5 min read',
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  published_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_posts_slug (slug),
  KEY idx_posts_pub_date (is_published, published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_users (
  id VARCHAR(64) NOT NULL,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(191) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(40) NOT NULL DEFAULT 'ADMIN',
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_admin_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
