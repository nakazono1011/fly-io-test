import db from './';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import path from 'path';

async function runMigration() {
  try {
    await migrate(db, {
      migrationsFolder: path.join(process.cwd(), 'drizzle'),
    });
    console.log('Migration completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

runMigration();
