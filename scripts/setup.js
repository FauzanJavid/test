#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Shiv Accounts Cloud...\n');

// Create .env.local if it doesn't exist
const envPath = path.join(process.cwd(), '.env.local');
if (!fs.existsSync(envPath)) {
  const envContent = `# Database
DATABASE_URL="postgresql://username:password@localhost:5432/shiv_accounts_cloud"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="${generateSecret()}"

# HSN API (optional)
HSN_API_KEY="your-hsn-api-key"
HSN_API_URL="https://api.hsn.com/v1"

# App Configuration
APP_NAME="Shiv Accounts Cloud"
APP_URL="http://localhost:3000"
`;

  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env.local file');
} else {
  console.log('⚠️  .env.local already exists, skipping...');
}

// Generate a random secret
function generateSecret() {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

console.log('\n📋 Next steps:');
console.log('1. Update DATABASE_URL in .env.local with your PostgreSQL connection string');
console.log('2. Run: pnpm db:push');
console.log('3. Run: pnpm db:seed');
console.log('4. Run: pnpm dev');
console.log('\n🎉 Setup complete! Visit http://localhost:3000 to get started.');
console.log('\n🔑 Default login credentials:');
console.log('   Email: admin@shivaccounts.com');
console.log('   Password: admin123');
