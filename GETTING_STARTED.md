# 🚀 Getting Started with Shiv Accounts Cloud

Welcome to the **Modular Manufacturing Management Platform**! This guide will help you get the application up and running quickly.

## ⚡ Quick Start (5 minutes)

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Setup Environment
```bash
pnpm setup
```
This creates a `.env.local` file with default configuration.

### 3. Configure Database
Edit `.env.local` and update the `DATABASE_URL` with your PostgreSQL connection string:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/shiv_accounts_cloud"
```

**Database Options:**
- **Local PostgreSQL**: Install locally and create database
- **Neon (Recommended)**: Sign up at [neon.tech](https://neon.tech) for free cloud database
- **Supabase**: Get free PostgreSQL at [supabase.com](https://supabase.com)
- **Railway**: Deploy database at [railway.app](https://railway.app)

### 4. Initialize Database
```bash
# Push schema to database
pnpm db:push

# Seed with sample data
pnpm db:seed
```

### 5. Start Development Server
```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) 🎉

## 🔑 Login Credentials

After seeding the database, use these credentials:

- **Email**: admin@shivaccounts.com
- **Password**: admin123

## 🏗️ What's Included

### ✅ Fully Functional Features

#### **Master Data Management**
- **Contacts**: Add, edit, delete customers and vendors
- **Products**: Product catalog with HSN codes and inventory
- **Taxes**: Tax configuration and rate management
- **Chart of Accounts**: Complete accounting ledger

#### **User Interface**
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Data**: Live updates with React Query
- **Form Validation**: Client and server-side validation
- **Loading States**: Skeleton loaders and error handling
- **Modal Dialogs**: Create and edit records seamlessly

#### **Authentication & Security**
- **NextAuth.js**: Secure authentication system
- **Role-based Access**: Admin, Accountant, Contact roles
- **Protected Routes**: Middleware-based route protection
- **Session Management**: Persistent login sessions

#### **API & Database**
- **RESTful APIs**: Complete CRUD operations
- **PostgreSQL**: Robust relational database
- **Drizzle ORM**: Type-safe database operations
- **Zod Validation**: Schema validation for all inputs

#### **Business Logic**
- **HSN Integration**: GST compliance and tax calculations
- **Financial Reporting**: Balance sheet and P&L statements
- **Search & Filtering**: Real-time search across all modules
- **Data Export**: Ready for PDF/Excel export

## 🎯 Key Features Working

### **Dashboard Overview**
- Real-time KPI cards (Revenue, Expenses, Profit, Customers)
- Recent activity feed
- Quick access to all modules
- Responsive grid layout

### **Contact Management**
- ✅ Add new contacts with GST/PAN details
- ✅ Edit existing contacts
- ✅ Delete contacts with confirmation
- ✅ Search contacts by name
- ✅ Filter by contact type (Customer/Vendor/Both)
- ✅ Real-time data updates

### **Product Management**
- ✅ Add products with HSN codes
- ✅ HSN code suggestions and validation
- ✅ Inventory tracking (stock quantity, min levels)
- ✅ Pricing management (purchase/selling prices)
- ✅ Tax rate configuration
- ✅ Search and filter products
- ✅ Edit and delete products

### **Tax Configuration**
- ✅ Add tax types and rates
- ✅ GST, CGST, SGST, IGST support
- ✅ TDS configuration
- ✅ Search and manage taxes

### **Chart of Accounts**
- ✅ Hierarchical account structure
- ✅ Asset, Liability, Equity, Income, Expense categories
- ✅ Account code management
- ✅ Balance tracking

## 🔧 Available Commands

```bash
# Development
pnpm dev                 # Start development server
pnpm build              # Build for production
pnpm start              # Start production server

# Database
pnpm db:generate        # Generate migration files
pnpm db:push           # Push schema to database
pnpm db:studio         # Open Drizzle Studio (database GUI)
pnpm db:seed           # Seed database with sample data

# Code Quality
pnpm lint              # Run ESLint
pnpm typecheck         # Run TypeScript checks
pnpm test              # Run tests
pnpm format.fix        # Format code with Prettier

# Setup
pnpm setup             # Initialize project configuration
```

## 🗄️ Database Schema

The application includes a complete accounting database schema:

- **users** - User accounts with roles
- **contacts** - Customers and vendors
- **products** - Product catalog with HSN codes
- **taxes** - Tax configurations
- **chart_of_accounts** - Accounting ledger
- **transactions** - Financial transactions
- **orders** - Purchase/Sales orders
- **invoices** - Generated invoices
- **payments** - Payment records

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/signin` - User sign in
- `GET /api/auth/session` - Get current session

### Master Data
- `GET /api/contacts` - List contacts
- `POST /api/contacts` - Create contact
- `GET /api/contacts/[id]` - Get contact
- `PUT /api/contacts/[id]` - Update contact
- `DELETE /api/contacts/[id]` - Delete contact

### Products
- `GET /api/products` - List products
- `POST /api/products` - Create product
- `GET /api/products/[id]` - Get product
- `PUT /api/products/[id]` - Update product
- `DELETE /api/products/[id]` - Delete product

### Reports
- `GET /api/reports/balance-sheet` - Generate balance sheet
- `GET /api/reports/profit-loss` - Generate P&L statement

## 🎨 UI Components

### **Pre-built Components**
- **Forms**: ContactForm, ProductForm with validation
- **Cards**: ContactsCard, ProductsCard, TaxesCard, etc.
- **Modals**: Dialog components for create/edit operations
- **Tables**: Data display with pagination
- **Charts**: Ready for financial data visualization

### **Styling System**
- **Tailwind CSS**: Utility-first styling
- **Shadcn/ui**: Modern component library
- **Responsive Design**: Mobile-first approach
- **Dark/Light Mode**: Theme support ready

## 🚀 Next Steps

### **Immediate Actions**
1. **Test the Application**: Try adding contacts and products
2. **Explore Features**: Navigate through all modules
3. **Customize Data**: Add your own business data
4. **Configure Taxes**: Set up your tax rates

### **Development Tasks**
1. **Add More Features**: Extend with additional functionality
2. **Customize UI**: Modify colors, layouts, and components
3. **Add Reports**: Implement additional financial reports
4. **Integrate APIs**: Connect with external services

### **Production Deployment**
1. **Choose Platform**: Vercel, Railway, or AWS
2. **Set Environment Variables**: Configure production settings
3. **Database Setup**: Use production PostgreSQL
4. **Domain Configuration**: Set up custom domain

## 🆘 Troubleshooting

### **Common Issues**

**Database Connection Error**
```bash
# Check your DATABASE_URL in .env.local
# Ensure PostgreSQL is running
# Verify database credentials
```

**Authentication Issues**
```bash
# Check NEXTAUTH_SECRET is set
# Verify NEXTAUTH_URL matches your domain
# Clear browser cookies and try again
```

**Build Errors**
```bash
# Run type checking
pnpm typecheck

# Check for linting errors
pnpm lint

# Ensure all dependencies are installed
pnpm install
```

### **Getting Help**

1. **Check Logs**: Look at browser console and terminal output
2. **Database Studio**: Use `pnpm db:studio` to inspect database
3. **Documentation**: Refer to README.md and SETUP.md
4. **Issues**: Create GitHub issue with error details

## 🎉 Success!

You now have a fully functional manufacturing accounting system! The application includes:

- ✅ Complete authentication system
- ✅ Master data management
- ✅ Real-time data updates
- ✅ Form validation and error handling
- ✅ Responsive design
- ✅ Database integration
- ✅ API endpoints
- ✅ Sample data

**Ready to use**: Add your business data and start managing your manufacturing operations!

---

**Need Help?** Check our [documentation](./README.md) or create an [issue](https://github.com/your-repo/issues).
