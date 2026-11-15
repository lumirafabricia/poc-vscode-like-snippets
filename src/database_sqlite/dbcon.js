
import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

console.log(`current process cwd is ${process.cwd()}`);

const DbPath = path.join(process.cwd(),'snippets.db');

const db = new Database(DbPath);

db.pragma('journal_mode = WAL');
const schema = fs.readFileSync(
  path.join(process.cwd(), 'src/database_sqlite/schema.sql'),
  'utf8'
);
db.exec(schema);
export default db;