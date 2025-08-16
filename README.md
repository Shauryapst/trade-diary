# Trade Diary

A production-level trading diary application built with Next.js, NextAuth.js, and Chakra UI.

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── auth/          # Authentication endpoints
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # Reusable UI components
│   ├── AuthModal.tsx      # Authentication modal
│   ├── Dashboard.tsx      # User dashboard
│   ├── Landing.tsx        # Landing page
│   ├── Loading.tsx        # Loading component
│   └── Providers.tsx      # App providers
├── hooks/                 # Custom React hooks
│   └── useAuth.ts         # Authentication logic
├── lib/                   # Utility libraries
│   └── prisma.ts          # Database client
├── types/                 # TypeScript type definitions
│   └── auth.ts            # Authentication types
└── theme.ts               # Chakra UI theme
```

## 🚀 Features

- **Authentication**: Google, Facebook, and email/password login
- **Production Structure**: Organized components, hooks, and types
- **Type Safety**: Full TypeScript support
- **Responsive Design**: Mobile-first approach
- **Modern UI**: Clean, professional interface

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Authentication**: NextAuth.js v5
- **UI Library**: Chakra UI v3
- **Database**: PostgreSQL with Prisma
- **Language**: TypeScript
- **Styling**: Tailwind CSS

## 📦 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/tradediary"
   
   # NextAuth
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   
   # OAuth Providers
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   FACEBOOK_CLIENT_ID="your-facebook-client-id"
   FACEBOOK_CLIENT_SECRET="your-facebook-client-secret"
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## 🏛️ Architecture

### Components
- **AuthModal**: Handles login/signup with OAuth and credentials
- **Dashboard**: Main interface for authenticated users
- **Landing**: Welcome page for unauthenticated users
- **Loading**: Reusable loading states

### Hooks
- **useAuth**: Centralized authentication logic and form validation

### Types
- **AuthFormData**: Form data structure
- **AuthErrors**: Error handling types
- **User**: User interface definition

## 🔐 Authentication Flow

1. **Landing Page**: Users see welcome screen with "Get Started" button
2. **Auth Modal**: Opens with OAuth options and email/password form
3. **Validation**: Client-side form validation with error messages
4. **Auto Sign-in**: After successful registration, users are automatically signed in
5. **Dashboard**: Authenticated users see personalized dashboard

## 🎨 UI/UX Features

- **Single Page Design**: Seamless transitions between states
- **Modal Authentication**: Non-intrusive login experience
- **Form Validation**: Real-time error feedback
- **Loading States**: Clear feedback during operations
- **Responsive Design**: Works on all device sizes

## 🚧 Next Steps

- [ ] Set up database migrations
- [ ] Configure OAuth providers
- [ ] Add trading functionality
- [ ] Implement broker API integration
- [ ] Add analytics and reporting
- [ ] Deploy to production

## 📝 Development

This application follows production-level practices:

- **Separation of Concerns**: Components, hooks, and types are properly organized
- **Reusability**: Components are modular and reusable
- **Type Safety**: Full TypeScript coverage
- **Error Handling**: Comprehensive error states and validation
- **Performance**: Optimized for production use
