# Shiv Accounts Cloud - Setup Guide

This guide will help you set up the Modular Manufacturing Management Platform (Shiv Accounts Cloud) on your local development environment.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **pnpm** (recommended) or npm
- **PostgreSQL** database (local or cloud)
- **Git**

## Quick Start

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd shiv-accounts-cloud

# Install dependencies
pnpm install
```

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Update the following environment variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/shiv_accounts_cloud"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Optional: HSN API (if using external service)
HSN_API_KEY="your-hsn-api-key"
HSN_API_URL="https://api.hsn.com/v1"
```

### 3. Database Setup

#### Option A: Local PostgreSQL

1. Install PostgreSQL locally
2. Create a database:
   ```sql
   CREATE DATABASE shiv_accounts_cloud;
   ```
3. Update your `DATABASE_URL` in `.env.local`

#### Option B: Neon (Recommended for Development)

1. Sign up at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string to your `DATABASE_URL`

#### Option C: Other Cloud Providers

- **Supabase**: Get connection string from project settings
- **Railway**: Get connection string from database service
- **PlanetScale**: Get connection string from database dashboard

### 4. Database Migration and Seeding

```bash
# Generate migration files
pnpm db:generate

# Push schema to database
pnpm db:push

# Seed with sample data
pnpm db:seed
```

### 5. Start Development Server

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## Default Login Credentials

After seeding the database, you can log in with:

- **Email**: admin@shivaccounts.com
- **Password**: admin123

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Protected dashboard routes
│   ├── api/               # API routes
│   └── globals.css
├── components/            # Reusable UI components
│   ├── ui/               # Shadcn components
│   ├── forms/            # Form components
│   └── layout/           # Layout components
├── lib/                  # Utility libraries
│   ├── db/              # Database configuration
│   ├── auth/            # Authentication setup
│   ├── validations/     # Schema validations
│   ├── hsn/             # HSN code utilities
│   └── reports/         # Reporting engine
├── types/               # TypeScript type definitions
└── utils/               # Helper functions
```

## Available Scripts

```bash
# Development
pnpm dev                 # Start development server
pnpm build              # Build for production
pnpm start              # Start production server

# Database
pnpm db:generate        # Generate migration files
pnpm db:push           # Push schema to database
pnpm db:studio         # Open Drizzle Studio
pnpm db:migrate        # Run migrations
pnpm db:seed           # Seed database with sample data

# Code Quality
pnpm lint              # Run ESLint
pnpm typecheck         # Run TypeScript checks
pnpm test              # Run tests
pnpm format.fix        # Format code with Prettier
```

## Key Features

### 🏢 Master Data Management
- **Contacts**: Customer and vendor management
- **Products**: Product catalog with HSN codes
- **Taxes**: Tax configuration and rates
- **Chart of Accounts**: Accounting ledger setup

### 💼 Transaction Management
- **Purchase Orders**: Vendor order management
- **Sales Orders**: Customer order processing
- **Invoices**: Invoice generation and management
- **Payments**: Payment recording and tracking

### 📊 Financial Reporting
- **Balance Sheet**: Real-time financial position
- **Profit & Loss**: Income statement generation
- **Stock Statement**: Inventory reports
- **Custom Reports**: Flexible reporting system

### 🔧 Technical Features
- **HSN Integration**: GST compliance and tax calculations
- **Role-based Access**: Admin, Accountant, Contact roles
- **Real-time Dashboard**: KPIs and activity tracking
- **Responsive Design**: Works on all devices

## Database Schema

### Core Tables
- `users` - User accounts with roles
- `contacts` - Customers and vendors
- `products` - Product catalog with HSN codes
- `taxes` - Tax configurations
- `chart_of_accounts` - Accounting ledger
- `transactions` - All financial transactions
- `orders` - Purchase/Sales orders
- `invoices` - Generated invoices/bills
- `payments` - Payment records

## API Endpoints

### Authentication
- `POST /api/auth/signin` - User sign in
- `POST /api/auth/signup` - User registration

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

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check your `DATABASE_URL` in `.env.local`
   - Ensure PostgreSQL is running
   - Verify database credentials

2. **Migration Errors**
   - Run `pnpm db:push` to sync schema
   - Check database permissions
   - Ensure database exists

3. **Authentication Issues**
   - Check `NEXTAUTH_SECRET` is set
   - Verify `NEXTAUTH_URL` matches your domain
   - Clear browser cookies and try again

4. **Build Errors**
   - Run `pnpm typecheck` to check TypeScript errors
   - Run `pnpm lint` to check ESLint errors
   - Ensure all dependencies are installed

### Getting Help

1. Check the [README.md](./README.md) for detailed documentation
2. Review the [API documentation](./docs/api.md)
3. Check existing [GitHub issues](https://github.com/your-repo/issues)
4. Create a new issue with detailed error information

## Production Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

- **Railway**: Connect GitHub repo and set environment variables
- **Netlify**: Build command: `pnpm build`, Publish directory: `.next`
- **AWS**: Use AWS Amplify or EC2 with Docker

### Environment Variables for Production

```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret"
```

## Security Considerations

1. **Environment Variables**: Never commit `.env.local` to version control
2. **Database Security**: Use strong passwords and enable SSL
3. **Authentication**: Use strong `NEXTAUTH_SECRET`
4. **HTTPS**: Always use HTTPS in production
5. **Regular Updates**: Keep dependencies updated

## Performance Optimization

1. **Database Indexing**: Ensure proper indexes on frequently queried columns
2. **Caching**: Implement Redis for session storage in production
3. **CDN**: Use a CDN for static assets
4. **Monitoring**: Set up error tracking and performance monitoring

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

**Need Help?** Check our [documentation](./README.md) or create an [issue](https://github.com/your-repo/issues).
