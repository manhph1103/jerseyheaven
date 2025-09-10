# Project Structure - JerseyHeaven

## Root Directory

```
jerseyheavennn/
├── .env.local                    # Environment variables (not in version control)
├── .env.example                  # Example environment variables
├── .gitignore                    # Git ignore rules
├── .eslintrc.json               # ESLint configuration
├── .prettierrc                  # Prettier configuration
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies and scripts
├── prisma/
│   ├── schema.prisma            # Database schema
│   └── migrations/              # Database migration files
├── public/
│   ├── images/                  # Static images
│   │   ├── logos/              # Brand logos
│   │   ├── jerseys/            # Product images
│   │   └── icons/              # UI icons
│   ├── favicon.ico              # Site favicon
│   └── robots.txt               # SEO robots file
├── src/
│   ├── app/                     # Next.js 13+ App Router
│   │   ├── (auth)/             # Auth route group
│   │   │   ├── login/          # Login page
│   │   │   └── register/       # Registration page
│   │   ├── (dashboard)/        # Dashboard route group
│   │   │   ├── admin/          # Admin dashboard
│   │   │   └── account/        # User account pages
│   │   ├── api/                # API routes
│   │   │   ├── auth/           # Authentication endpoints
│   │   │   ├── products/       # Product management
│   │   │   ├── orders/         # Order processing
│   │   │   ├── payments/       # Payment processing
│   │   │   └── webhooks/       # Webhook handlers
│   │   ├── cart/               # Shopping cart page
│   │   ├── checkout/           # Checkout process
│   │   ├── products/           # Product catalog
│   │   │   └── [id]/          # Individual product pages
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   ├── loading.tsx         # Loading UI
│   │   ├── not-found.tsx       # 404 page
│   │   └── page.tsx            # Home page
│   ├── components/             # Reusable UI components
│   │   ├── ui/                # Base UI components (shadcn/ui)
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   └── ...
│   │   ├── forms/             # Form components
│   │   │   ├── login-form.tsx
│   │   │   ├── checkout-form.tsx
│   │   │   └── product-form.tsx
│   │   ├── layout/            # Layout components
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── navigation.tsx
│   │   │   └── sidebar.tsx
│   │   ├── product/           # Product-related components
│   │   │   ├── product-card.tsx
│   │   │   ├── product-gallery.tsx
│   │   │   ├── product-filters.tsx
│   │   │   └── size-selector.tsx
│   │   ├── cart/              # Shopping cart components
│   │   │   ├── cart-item.tsx
│   │   │   ├── cart-summary.tsx
│   │   │   └── cart-drawer.tsx
│   │   └── common/            # Common components
│   │       ├── loading-spinner.tsx
│   │       ├── error-boundary.tsx
│   │       └── toast.tsx
│   ├── lib/                   # Utility libraries
│   │   ├── auth.ts            # Authentication utilities
│   │   ├── db.ts              # Database connection
│   │   ├── stripe.ts          # Stripe configuration
│   │   ├── utils.ts           # General utilities
│   │   └── validations.ts     # Form validation schemas
│   ├── hooks/                 # Custom React hooks
│   │   ├── use-cart.ts        # Cart state management
│   │   ├── use-auth.ts        # Authentication state
│   │   └── use-local-storage.ts
│   ├── store/                 # State management
│   │   ├── cart-store.ts      # Cart state (Zustand)
│   │   ├── auth-store.ts      # Auth state
│   │   └── ui-store.ts        # UI state
│   ├── types/                 # TypeScript type definitions
│   │   ├── auth.ts            # Authentication types
│   │   ├── product.ts         # Product types
│   │   ├── order.ts           # Order types
│   │   └── api.ts             # API response types
│   └── styles/                # Additional styles
│       ├── globals.css        # Global CSS
│       └── components.css     # Component-specific styles
├── tests/                     # Test files
│   ├── __mocks__/            # Test mocks
│   ├── components/           # Component tests
│   ├── pages/                # Page tests
│   └── utils/                # Utility tests
├── docs/                     # Project documentation
│   ├── api/                  # API documentation
│   ├── deployment/           # Deployment guides
│   └── development/          # Development guides
└── README.md                 # Project overview and setup
```

## Detailed Structure

### `/src/app/` - Next.js App Router
The main application directory using Next.js 13+ App Router pattern:

- **Route Groups:** `(auth)` and `(dashboard)` organize related routes without affecting URL structure
- **API Routes:** All backend endpoints under `/api/` with clear separation by functionality
- **Dynamic Routes:** `[id]` for dynamic product pages
- **Layout Files:** `layout.tsx` for shared layouts, `loading.tsx` for loading states

### `/src/components/` - Component Organization
Modular component structure for maintainability:

- **`ui/`:** Base components from shadcn/ui library
- **`forms/`:** All form-related components
- **`layout/`:** Layout and navigation components
- **`product/`:** Product-specific components
- **`cart/`:** Shopping cart functionality
- **`common/`:** Shared utility components

### `/src/lib/` - Utility Libraries
Core utilities and configurations:

- **`auth.ts`:** NextAuth.js configuration and utilities
- **`db.ts`:** Prisma database connection and utilities
- **`stripe.ts`:** Stripe payment configuration
- **`utils.ts`:** General utility functions
- **`validations.ts`:** Zod validation schemas

### `/src/hooks/` - Custom React Hooks
Reusable stateful logic:

- **`use-cart.ts`:** Cart state management and operations
- **`use-auth.ts`:** Authentication state and user data
- **`use-local-storage.ts`:** Local storage utilities

### `/src/store/` - State Management
Global state management using Zustand:

- **`cart-store.ts`:** Shopping cart state
- **`auth-store.ts`:** Authentication state
- **`ui-store.ts`:** UI state (modals, notifications, etc.)

### `/src/types/` - TypeScript Definitions
Type safety and IntelliSense support:

- **`auth.ts`:** User and session types
- **`product.ts`:** Product and category types
- **`order.ts`:** Order and payment types
- **`api.ts`:** API request/response types

### `/public/` - Static Assets
Publicly accessible files:

- **`images/`:** Organized by category (logos, jerseys, icons)
- **`favicon.ico`:** Site favicon
- **`robots.txt`:** SEO configuration

### `/prisma/` - Database Management
Database schema and migrations:

- **`schema.prisma`:** Database schema definition
- **`migrations/`:** Database migration files

### `/tests/` - Testing Structure
Comprehensive testing setup:

- **`__mocks__/`:** Mock implementations for testing
- **Component tests:** Individual component testing
- **Page tests:** Full page integration tests
- **Utility tests:** Function and hook testing

## File Naming Conventions

### Components
- **PascalCase:** `ProductCard.tsx`, `CheckoutForm.tsx`
- **Descriptive names:** Clear indication of component purpose
- **Consistent suffixes:** `-form`, `-card`, `-modal` for component types

### Utilities and Hooks
- **camelCase:** `useCart.ts`, `formatPrice.ts`
- **Prefix conventions:** `use-` for hooks, `format-` for formatters

### API Routes
- **kebab-case:** `product-management.ts`, `order-processing.ts`
- **RESTful naming:** Match HTTP methods and resource names

### Types
- **PascalCase:** `Product`, `User`, `OrderItem`
- **Interface prefix:** `I` for interfaces (optional)
- **Type suffix:** `Type` for complex types

## Configuration Files

### Environment Variables
```bash
# .env.local
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="http://localhost:3000"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
CLOUDINARY_URL="cloudinary://..."
```

### Package.json Scripts
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "jest",
    "test:watch": "jest --watch",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:generate": "prisma generate"
  }
}
```

## Development Workflow

### 1. Feature Development
1. Create feature branch from `main`
2. Implement components in appropriate directories
3. Add tests for new functionality
4. Update types and documentation
5. Create pull request for review

### 2. Component Creation
1. Create component file in appropriate directory
2. Add TypeScript interfaces
3. Implement component logic
4. Add to storybook (if applicable)
5. Write unit tests

### 3. API Development
1. Define API route in `/src/app/api/`
2. Add request/response types
3. Implement business logic
4. Add error handling
5. Write integration tests

### 4. Database Changes
1. Update Prisma schema
2. Generate migration
3. Test migration locally
4. Update related types
5. Deploy migration

## Build and Deployment Structure

### Production Build
- **Static Generation:** Product pages and marketing pages
- **Server-Side Rendering:** Dynamic content and user-specific pages
- **API Routes:** Serverless functions for backend logic
- **Image Optimization:** Next.js automatic image optimization

### Deployment Pipeline
1. **Development:** Local development with hot reload
2. **Staging:** Vercel preview deployments for testing
3. **Production:** Vercel production deployment
4. **Database:** Separate staging and production databases

### Environment-Specific Configurations
- **Development:** Local PostgreSQL, test Stripe keys
- **Staging:** Staging database, test payment processing
- **Production:** Production database, live payment processing

This structure provides a scalable, maintainable foundation for your football jersey e-commerce website while following Next.js and React best practices.
