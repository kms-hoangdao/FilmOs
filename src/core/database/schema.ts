/**
 * Database Schema Definitions
 *
 * Rolls table: Stores film roll information
 * Photos table: Stores photos for each roll
 */

export const SCHEMA = {
  ROLLS: `
    CREATE TABLE IF NOT EXISTS rolls (
      id TEXT PRIMARY KEY,
      film_brand TEXT,
      film_model TEXT,
      iso INTEGER,
      total_exposures INTEGER,
      aperture TEXT,
      shutter_speed TEXT,
      location TEXT,
      date_loaded TEXT,
      note TEXT,
      created_at TEXT,
      updated_at TEXT
    );
  `,
  PHOTOS: `
    CREATE TABLE IF NOT EXISTS photos (
      id TEXT PRIMARY KEY,
      roll_id TEXT,
      image_uri TEXT NOT NULL,
      asset_id TEXT,
      created_at TEXT,
      FOREIGN KEY (roll_id) REFERENCES rolls(id) ON DELETE CASCADE
    );
  `
};
