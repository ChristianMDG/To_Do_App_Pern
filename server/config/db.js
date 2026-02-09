import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  user: 'christian',
  password: '092MLBOA',
  host: 'localhost',
  port: 5432,
  database: 'tododb'
});

export default pool;