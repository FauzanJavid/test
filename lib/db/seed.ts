import { db } from './index';
import { users, contacts, products, taxes, chartOfAccounts } from './schema';
import bcrypt from 'bcryptjs';

async function seed() {
  try {
    console.log('🌱 Starting database seed...');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12);
    const adminUser = await db.insert(users).values({
      email: 'admin@shivaccounts.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    }).returning();

    console.log('✅ Admin user created');

    // Create sample contacts
    const sampleContacts = await db.insert(contacts).values([
      {
        name: 'ABC Manufacturing Ltd',
        type: 'CUSTOMER',
        email: 'orders@abcmanufacturing.com',
        phone: '+91-9876543210',
        address: '123 Industrial Area, Mumbai',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        gstin: '27AABCU9603R1ZX',
        pan: 'AABCU9603R',
      },
      {
        name: 'XYZ Suppliers Pvt Ltd',
        type: 'VENDOR',
        email: 'supply@xyzsuppliers.com',
        phone: '+91-9876543211',
        address: '456 Business Park, Delhi',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110001',
        gstin: '07ABCDE1234F1Z5',
        pan: 'ABCDE1234F',
      },
      {
        name: 'Tech Solutions Inc',
        type: 'BOTH',
        email: 'info@techsolutions.com',
        phone: '+91-9876543212',
        address: '789 Tech Hub, Bangalore',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        gstin: '29FGHIJ5678K1L9',
        pan: 'FGHIJ5678K',
      },
    ]).returning();

    console.log('✅ Sample contacts created');

    // Create sample products
    const sampleProducts = await db.insert(products).values([
      {
        name: 'Office Chair',
        description: 'Ergonomic office chair with lumbar support',
        sku: 'CHAIR-001',
        hsnCode: '9401',
        category: 'Furniture',
        unit: 'PCS',
        purchasePrice: 2500.00,
        sellingPrice: 3500.00,
        taxRate: 18.00,
        stockQuantity: 50,
        minStockLevel: 10,
      },
      {
        name: 'Laptop Computer',
        description: 'Business laptop with Intel i7 processor',
        sku: 'LAPTOP-001',
        hsnCode: '8471',
        category: 'Electronics',
        unit: 'PCS',
        purchasePrice: 45000.00,
        sellingPrice: 55000.00,
        taxRate: 18.00,
        stockQuantity: 25,
        minStockLevel: 5,
      },
      {
        name: 'Consulting Services',
        description: 'Business consulting and advisory services',
        sku: 'CONS-001',
        hsnCode: '9983',
        category: 'Services',
        unit: 'HRS',
        purchasePrice: 0.00,
        sellingPrice: 2500.00,
        taxRate: 18.00,
        stockQuantity: 0,
        minStockLevel: 0,
      },
      {
        name: 'Raw Materials - Steel',
        description: 'High-grade steel for manufacturing',
        sku: 'STEEL-001',
        hsnCode: '7208',
        category: 'Raw Materials',
        unit: 'KG',
        purchasePrice: 85.00,
        sellingPrice: 120.00,
        taxRate: 18.00,
        stockQuantity: 1000,
        minStockLevel: 200,
      },
    ]).returning();

    console.log('✅ Sample products created');

    // Create sample taxes
    const sampleTaxes = await db.insert(taxes).values([
      {
        name: 'GST',
        type: 'Goods and Services Tax',
        rate: 18.00,
        description: 'Standard GST rate for most goods and services',
      },
      {
        name: 'CGST',
        type: 'Central GST',
        rate: 9.00,
        description: 'Central component of GST for intra-state transactions',
      },
      {
        name: 'SGST',
        type: 'State GST',
        rate: 9.00,
        description: 'State component of GST for intra-state transactions',
      },
      {
        name: 'IGST',
        type: 'Integrated GST',
        rate: 18.00,
        description: 'Integrated GST for inter-state transactions',
      },
      {
        name: 'TDS',
        type: 'Tax Deducted at Source',
        rate: 10.00,
        description: 'Tax deduction on payments to vendors',
      },
    ]).returning();

    console.log('✅ Sample taxes created');

    // Create chart of accounts
    const sampleAccounts = await db.insert(chartOfAccounts).values([
      // Assets
      { code: '1000', name: 'Assets', type: 'ASSET', balance: 0 },
      { code: '1100', name: 'Current Assets', type: 'ASSET', parentId: 1, balance: 0 },
      { code: '1110', name: 'Cash', type: 'ASSET', parentId: 2, balance: 50000 },
      { code: '1120', name: 'Bank Account', type: 'ASSET', parentId: 2, balance: 200000 },
      { code: '1130', name: 'Accounts Receivable', type: 'ASSET', parentId: 2, balance: 75000 },
      { code: '1140', name: 'Inventory', type: 'ASSET', parentId: 2, balance: 150000 },
      { code: '1200', name: 'Fixed Assets', type: 'ASSET', parentId: 1, balance: 0 },
      { code: '1210', name: 'Equipment', type: 'ASSET', parentId: 7, balance: 300000 },
      { code: '1220', name: 'Furniture', type: 'ASSET', parentId: 7, balance: 50000 },

      // Liabilities
      { code: '2000', name: 'Liabilities', type: 'LIABILITY', balance: 0 },
      { code: '2100', name: 'Current Liabilities', type: 'LIABILITY', parentId: 10, balance: 0 },
      { code: '2110', name: 'Accounts Payable', type: 'LIABILITY', parentId: 11, balance: 45000 },
      { code: '2120', name: 'Accrued Expenses', type: 'LIABILITY', parentId: 11, balance: 15000 },
      { code: '2200', name: 'Long-term Liabilities', type: 'LIABILITY', parentId: 10, balance: 0 },
      { code: '2210', name: 'Long-term Loans', type: 'LIABILITY', parentId: 14, balance: 200000 },

      // Equity
      { code: '3000', name: 'Equity', type: 'EQUITY', balance: 0 },
      { code: '3100', name: 'Owner\'s Capital', type: 'EQUITY', parentId: 16, balance: 500000 },
      { code: '3200', name: 'Retained Earnings', type: 'EQUITY', parentId: 16, balance: 75000 },

      // Income
      { code: '4000', name: 'Income', type: 'INCOME', balance: 0 },
      { code: '4100', name: 'Sales Revenue', type: 'INCOME', parentId: 18, balance: 0 },
      { code: '4200', name: 'Service Revenue', type: 'INCOME', parentId: 18, balance: 0 },

      // Expenses
      { code: '5000', name: 'Expenses', type: 'EXPENSE', balance: 0 },
      { code: '5100', name: 'Cost of Goods Sold', type: 'EXPENSE', parentId: 21, balance: 0 },
      { code: '5200', name: 'Operating Expenses', type: 'EXPENSE', parentId: 21, balance: 0 },
      { code: '5210', name: 'Rent', type: 'EXPENSE', parentId: 23, balance: 0 },
      { code: '5220', name: 'Utilities', type: 'EXPENSE', parentId: 23, balance: 0 },
      { code: '5230', name: 'Salaries', type: 'EXPENSE', parentId: 23, balance: 0 },
    ]).returning();

    console.log('✅ Chart of accounts created');

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Sample Data Created:');
    console.log(`- 1 Admin user (admin@shivaccounts.com / admin123)`);
    console.log(`- ${sampleContacts.length} sample contacts`);
    console.log(`- ${sampleProducts.length} sample products`);
    console.log(`- ${sampleTaxes.length} tax configurations`);
    console.log(`- ${sampleAccounts.length} chart of accounts entries`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

// Run the seed function
seed()
  .then(() => {
    console.log('✅ Seeding completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  });
