# 🔗 URL Shortener

A modern, full-featured URL shortener built with Next.js, TypeScript, MySQL, and Prisma. Features comprehensive analytics, advanced link management, and a beautiful UI.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748)
![License](https://img.shields.io/badge/license-MIT-green)



## Features

- 🔐 User authentication (signup/login)
- 🔗 Create custom short URLs
- 📊 Analytics dashboard with charts
- 📱 QR code generation
- 🎨 Modern UI with shadcn/ui
- 🌙 Dark mode support

### 🔐 Authentication
- Secure user registration and login
- Password hashing with bcryptjs
- Session management with NextAuth.js
- Protected routes and API endpoints

### 🔗 URL Shortening
- Auto-generated short slugs using nanoid
- Custom slug support
- Link titles for easy organization
- Bulk operations (select and delete multiple links)

### 🚀 Advanced Link Features
- **Link Expiration**: Set expiration dates for temporary links
- **Password Protection**: Secure links with optional passwords
- **Click Limits**: Set maximum click limits (maxClicks)
- **Click Tracking**: Real-time click counter (currentClicks)

### 📊 Comprehensive Analytics
- **Time Range Filters**: View data for last 7 days, 30 days, or all time
- **Clicks Over Time**: Interactive area chart showing click trends
- **Device Breakdown**: Pie chart with mobile/desktop/tablet distribution
- **Browser Statistics**: Bar chart showing browser usage
- **Geographic Data**: Country-based visit distribution
- **Top Referrers**: Horizontal bar chart of traffic sources
- **CSV Export**: Download analytics data for external analysis

### 📱 Dashboard
- Real-time statistics (total links, clicks, recent activity)
- Search and filter links
- Sort by newest, oldest, or most clicks
- Pagination (9 links per page)
- Link cards with metadata and actions
- Copy to clipboard functionality
- Edit and delete links
- QR code generation and download

### 🎨 UI/UX
- Modern landing page with animations
- Full pricing section (Free/Pro/Enterprise tiers)
- Testimonials and FAQ sections
- Toast notifications with Sonner
- Loading states and skeleton loaders
- Form validation with error handling
- Smooth animations and transitions
- Empty states with helpful messages
- Fully responsive design
- Dark mode support

### 🌐 Internationalization
- Multi-language support (English/Arabic)
- RTL layout support
- Language switcher component

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Database**: MySQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **Charts**: Recharts
- **QR Codes**: qrcode.react
- **Notifications**: Sonner (react-hot-toast)
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- MySQL database (local or remote)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/url-shortener.git
   cd url-shortener
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Database
   DATABASE_URL="mysql://username:password@localhost:3306/url_shortener"

   # NextAuth
   NEXTAUTH_SECRET="your-secure-random-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"

   # Optional: Production URL
   # NEXT_PUBLIC_APP_URL="https://yourdomain.com"
   ```

   **Generate a secure NEXTAUTH_SECRET:**
   ```bash
   openssl rand -base64 32
   ```

4. **Set up the database**
   ```bash
   # Create database and run migrations
   npx prisma migrate deploy

   # Generate Prisma Client
   npx prisma generate
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Visit [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📋 Database Schema

### User
- User accounts with hashed passwords
- One-to-many relationship with links

### Link
- Short URL configurations
- Fields: `title`, `targetUrl`, `slug`, `expiresAt`, `password`, `maxClicks`, `currentClicks`
- Belongs to a user, has many visits

### Visit
- Analytics tracking for each click
- Fields: `device`, `browser`, `country`, `referrer`, `ip`, `timestamp`
- Belongs to a link

## 🎯 Key Features Explained

### Link Management
- **Search & Filter**: Quickly find links by URL or slug
- **Sorting Options**: Organize by date created or click count
- **Bulk Actions**: Select multiple links for batch deletion
- **Edit Links**: Update target URLs, slugs, and settings

### Analytics Dashboard
- **Interactive Charts**: Built with Recharts for smooth visualizations
- **Real-time Updates**: Click data updates immediately
- **Data Export**: Download CSV files for reporting
- **Filtering**: View analytics for specific time periods

### Security Features
- **Password Hashing**: bcryptjs with salt rounds
- **Protected Links**: Optional password protection for sensitive URLs
- **Session Management**: Secure cookie-based sessions
- **SQL Injection Prevention**: Prisma ORM with parameterized queries

## 🗂️ Project Structure

```
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── migrations/            # Database migrations
├── public/                    # Static assets
├── src/
│   ├── app/
│   │   ├── (auth)/           # Auth pages (login, signup)
│   │   ├── (dashboard)/      # Protected dashboard routes
│   │   ├── api/              # API routes
│   │   ├── [slug]/           # Dynamic redirect handler
│   │   └── verify/           # Password verification
│   ├── components/           # React components
│   │   └── ui/              # shadcn/ui components
│   ├── lib/                 # Utility functions
│   └── types/               # TypeScript type definitions
└── translations/            # i18n translation files
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Open Prisma Studio (database GUI)
- `npx prisma migrate dev` - Create and apply migrations

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Database Setup for Production

- Use a managed MySQL service (PlanetScale, AWS RDS, etc.)
- Update `DATABASE_URL` in production environment
- Run migrations: `npx prisma migrate deploy`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Prisma](https://www.prisma.io/) - Next-generation ORM
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible components
- [Recharts](https://recharts.org/) - Composable charting library

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

**Made with ❤️**
