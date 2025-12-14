const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

// Determine if we should use connection string or individual parameters
let poolConfig;

if (process.env.DATABASE_URL) {
  // Use connection string if provided (useful for Supabase)
  poolConfig = {
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DB_SSL === 'true' || process.env.DATABASE_URL.includes('supabase') 
      ? { rejectUnauthorized: false } 
      : false,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000, // Increased to 10 seconds
    query_timeout: 10000,
    statement_timeout: 10000,
  };
} else {
  // Use individual parameters
  poolConfig = {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'postgres',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: process.env.DB_SSL === 'true' || process.env.DB_SSL === '1'
      ? { 
          rejectUnauthorized: false,
          require: true
        } 
      : false,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000, // Increased to 10 seconds (was 2000ms)
    query_timeout: 10000,
    statement_timeout: 10000,
  };
}

const pool = new Pool(poolConfig);

// Test connection on startup
pool.connect()
  .then((client) => {
    console.log('✅ Connected to PostgreSQL database');
    if (poolConfig.host) {
      console.log(`   Host: ${poolConfig.host}`);
      console.log(`   Database: ${poolConfig.database}`);
    } else {
      console.log(`   Using connection string (DATABASE_URL)`);
    }
    client.release();
  })
  .catch((err) => {
    console.error('❌ Database connection failed:');
    console.error(`   Error: ${err.message}`);
    console.error('');
    console.error('Troubleshooting:');
    console.error('1. Check your .env file has correct database credentials');
    console.error('2. Verify DB_SSL=true for Supabase');
    console.error('3. Check if database host is accessible');
    console.error('4. Verify database is running (Supabase project is active)');
    console.error('5. Run: npm run test-connection (for detailed diagnostics)');
    console.error('');
    // Don't exit - let the app start and show errors on first query
  });

// Handle connection errors
pool.on('error', (err) => {
  console.error('❌ Unexpected error on idle database client:', err.message);
  // Don't exit the process - just log the error
});

// Handle connection timeouts
pool.on('acquire', (client) => {
  // Connection acquired successfully
});

pool.on('remove', (client) => {
  // Client removed from pool
});

module.exports = pool;

