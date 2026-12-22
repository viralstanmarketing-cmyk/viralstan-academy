import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { env } from "../config/env";
import { getPool, pool } from "../lib/db";

async function main() {
  const db = getPool();
  const email = env.adminSeedEmail;
  const name = env.adminSeedName;
  const passwordHash = await bcrypt.hash(env.adminSeedPassword, 12);
  const id = `adm-${crypto.randomUUID()}`;

  await db.execute(
    `INSERT INTO admin_users (id, name, email, password_hash, role)
     VALUES (?, ?, ?, ?, 'ADMIN')
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       password_hash = VALUES(password_hash)`,
    [id, name, email, passwordHash],
  );

  console.log(`Admin user seeded/updated cleanly: ${email}`);
  if (pool) {
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Admin seed failed:", err);
  process.exit(1);
});
