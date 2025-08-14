# Graphics India Online - Scalable Web and Mobile App Development Services

## Overview

This is a modern full-stack web application for Graphics India Online, a software development company specializing in scalable web and mobile app development services. The application features a React frontend with a Node.js/Express backend, providing a professional company website with contact form functionality, blog system, and portfolio showcase.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Client-side routing implemented with Wouter for lightweight navigation
- **UI Components**: Comprehensive design system built with shadcn/ui components and Radix UI primitives
- **Styling**: Tailwind CSS with custom dark theme and cosmic gradient design system
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **API Design**: RESTful API endpoints for contact submissions and blog posts
- **Data Validation**: Zod schemas for request validation and type safety
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development**: Hot module replacement with Vite integration for development workflow

### Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Database**: PostgreSQL (configured but using in-memory storage currently)
- **Schemas**: Structured tables for users, contact submissions, and blog posts
- **Migrations**: Drizzle Kit for database schema management

### UI/UX Design Patterns
- **Design System**: Custom cosmic-themed design with purple gradients and dark backgrounds
- **Responsive Design**: Mobile-first approach with Tailwind CSS responsive utilities
- **Component Architecture**: Modular component structure separating layout, sections, and UI components
- **Animation**: CSS-based animations for hover effects and page transitions
- **Typography**: Inter font family with custom font weights and spacing

### Development Workflow
- **Build System**: Vite for fast development and optimized production builds
- **Type Safety**: TypeScript throughout with shared types between frontend and backend
- **Code Organization**: Monorepo structure with shared schema and clear separation of concerns
- **Path Aliases**: Configured import aliases for cleaner import statements

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React 18 with React DOM
- **Component Library**: Radix UI primitives for accessible component foundations
- **Icons**: FontAwesome for consistent iconography
- **Data Fetching**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Hookform Resolvers
- **Validation**: Zod for schema validation
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer

### Backend Dependencies
- **Server Framework**: Express.js for HTTP server and middleware
- **Database**: Neon serverless PostgreSQL adapter
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod for request validation
- **Session Management**: Connect PG Simple for PostgreSQL session store
- **Development**: TSX for TypeScript execution and hot reloading

### Build and Development Tools
- **Build Tool**: Vite with React plugin and runtime error overlay
- **TypeScript**: Full TypeScript support with strict configuration
- **Database Tools**: Drizzle Kit for schema management and migrations
- **Development Environment**: Replit integration with cartographer plugin
- **Bundling**: ESBuild for server-side bundling in production

### Design and Styling
- **CSS Framework**: Tailwind CSS with custom configuration
- **Color System**: CSS custom properties for theme management
- **Component Variants**: Class Variance Authority for component styling
- **Utility Classes**: clsx and tailwind-merge for conditional styling
- **Responsive Design**: Tailwind responsive utilities for mobile-first design