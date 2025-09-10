# JerseyHeaven - Football Jersey E-Commerce Website

A modern, full-stack e-commerce website for authentic football jerseys from major leagues including Premier League, La Liga, Serie A, Bundesliga, and Ligue 1.

## 🚀 Features

- **Product Catalog**: Browse jerseys by league, team, and category
- **Shopping Cart**: Add, remove, and update items with persistent storage
- **Secure Checkout**: Stripe payment integration with multiple payment methods
- **User Authentication**: NextAuth.js with Google OAuth and email/password
- **Order Management**: Track orders and view order history
- **Admin Dashboard**: Manage products, orders, and inventory
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **SEO Optimized**: Next.js App Router with metadata optimization

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Images**: Cloudinary
- **Deployment**: Vercel

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jerseyheavennn
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/jerseyheaven"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
CLOUDINARY_URL="cloudinary://..."
```

5. Set up the database:
```bash
npm run db:push
npm run db:generate
```

6. Start the development server:
```bash
npm run dev
```

## 🗄️ Database Schema

The application uses Prisma with PostgreSQL. Key models include:

- **User**: User accounts and authentication
- **Product**: Jersey products with variants and images
- **Category**: Product categories (leagues, teams)
- **Order**: Customer orders and order items
- **Review**: Product reviews and ratings
- **Wishlist**: User wishlist items

## 🎨 Design System

- **Primary Color**: Jersey Green (#00B050)
- **Accent Color**: Championship Gold (#FFD700)
- **Secondary Color**: Stadium Blue (#1E3A8A)
- **Typography**: Inter font family
- **Spacing**: 4px base unit system

## 📱 Responsive Design

- **Mobile**: 320px - 767px (single column, touch-friendly)
- **Tablet**: 768px - 1023px (two columns, enhanced navigation)
- **Desktop**: 1024px+ (multi-column, full features)

## 🚀 Deployment

The application is optimized for deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema changes
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎯 Project Goals

This project demonstrates:
- Modern React/Next.js development
- Full-stack e-commerce implementation
- TypeScript best practices
- Responsive design principles
- Database design and ORM usage
- Payment integration
- Authentication and authorization
- SEO optimization
- Performance optimization

Perfect for showcasing skills in a job application or portfolio!
