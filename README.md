# Shiv Accounts Cloud - Manufacturing Management Platform

A cloud-based accounting system for manufacturing businesses with modular architecture, HSN code integration, and comprehensive financial management capabilities.

## 🚀 Features

### Core Functionality
- **Master Data Management**: Contacts, Products, Taxes, Chart of Accounts
- **Transaction Processing**: Purchase Orders, Sales Orders, Invoices, Payments
- **Financial Reporting**: Balance Sheet, P&L Statement, Stock Statement
- **HSN Code Integration**: GST compliance and tax calculations
- **Role-based Access Control**: Admin, Accountant, Contact roles
- **Real-time Dashboard**: KPIs, analytics, and activity tracking

### Technical Features
- **Next.js 14+** with App Router
- **PostgreSQL** database with Drizzle ORM
- **NextAuth.js** authentication
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Shadcn/ui** component library
- **Zod** for validation
- **Responsive Design** for all devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 14+ with App Router, React 18, TypeScript
- **Database**: Neon PostgreSQL with Drizzle ORM
- **UI Components**: Shadcn/ui with Tailwind CSS
- **Authentication**: NextAuth.js
- **Validation**: Zod
- **Deployment**: Vercel

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shiv-accounts-cloud
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update the following variables in `.env.local`:
   ```env
   DATABASE_URL="your-postgresql-connection-string"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"
   ```

4. **Set up the database**
   ```bash
   # Generate migration files
   pnpm drizzle-kit generate
   
   # Run migrations
   pnpm drizzle-kit push
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```

## 🗄️ Database Schema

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

### Key Relationships
- Users ↔ Contacts (one-to-many)
- Products ↔ Orders (many-to-many through order_items)
- Orders ↔ Invoices (one-to-one)
- Invoices ↔ Payments (one-to-many)

## 🔐 Authentication & Authorization

### User Roles
- **ADMIN**: Full system access
- **ACCOUNTANT**: Transaction and reporting access
- **CONTACT**: Limited access to own data

### Implementation
- NextAuth.js with JWT tokens
- Role-based route protection
- Session management
- Secure password hashing

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signin` - User sign in
- `POST /api/auth/signup` - User registration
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

### Transactions
- `GET /api/orders` - List orders
- `POST /api/orders` - Create order
- `GET /api/invoices` - List invoices
- `POST /api/invoices` - Create invoice
- `GET /api/payments` - List payments
- `POST /api/payments` - Record payment

## 🎨 UI Components

### Dashboard Components
- **DashboardOverview**: KPI cards and recent activity
- **ContactsCard**: Contact management interface
- **ProductsCard**: Product catalog management
- **TaxesCard**: Tax configuration interface
- **ChartOfAccountsCard**: Chart of accounts management

### Transaction Components
- **PurchaseOrdersCard**: Purchase order management
- **SalesOrdersCard**: Sales order management
- **PaymentRecordingCard**: Payment recording interface

### Report Components
- **BalanceSheetCard**: Balance sheet display
- **ProfitLossCard**: P&L statement display
- **StockStatementCard**: Stock statement display

## 🔧 Development

### Available Scripts
```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm typecheck    # Run TypeScript checks
pnpm test         # Run tests
```

### Database Commands
```bash
pnpm drizzle-kit generate    # Generate migration files
pnpm drizzle-kit push       # Push schema to database
pnpm drizzle-kit studio     # Open Drizzle Studio
```

## 🚀 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production
```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret"
```

## 📈 Performance Optimization

- Database query optimization
- API response caching
- Image optimization
- Code splitting
- Bundle analysis

## 🔒 Security Features

- Input sanitization
- SQL injection prevention
- XSS protection
- CSRF protection
- Secure headers
- Audit logging

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions, please contact the development team or create an issue in the repository.

---

**Shiv Accounts Cloud** - Streamlining manufacturing accounting with modern technology.
