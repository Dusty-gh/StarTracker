# Star Tracker - Motivational Web App for Children

## Overview

Star Tracker is a gamified motivational web application designed for children to track completed home tasks and earn visual rewards (stars) toward goals. The application features a child-friendly, celebration-focused interface with colorful star designs, confetti animations, and meme rewards. Parents control star additions through PIN authentication, while children enjoy watching their progress grow toward 20-star goals.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing with a simple single-page application structure.

**UI Component Library**: Shadcn UI (New York style) built on Radix UI primitives, providing accessible, customizable components with Tailwind CSS styling.

**State Management**: TanStack Query (React Query) for server state management, handling data fetching, caching, and synchronization with the backend.

**Styling Approach**: 
- Tailwind CSS with custom design tokens defined in CSS variables
- Dark mode optimized with a playful color palette (purple accents, vibrant star colors)
- Custom fonts from Google Fonts (Fredoka for headings, Inter for body text, Space Grotesk for numbers)
- Gamification-inspired design following principles from Duolingo and Khan Academy Kids

**Key UI Features**:
- Canvas confetti animations for goal achievements
- Progress tracking with visual feedback
- Collapsible accordion for completed goals history
- PIN-protected modal for parental controls
- Responsive grid layout for star displays
- **Auto-opening GIF viewer**: Modal automatically opens after adding a star to show the earned reward
- **GIF refresh feature**: "Change GIF" button allows refreshing the meme if the child doesn't like it (only available immediately after earning the star, not on subsequent views)
- **Modal sequencing**: When completing a 20-star goal, the GIF modal opens first, then the celebration modal appears after closing the GIF viewer
- **Tags manager**: Settings button in header provides PIN-protected access to customize GIF search keywords (add/remove tags)
- Interactive star cards with hover effects and click handlers

### Backend Architecture

**Runtime**: Node.js with Express.js server framework.

**API Design**: RESTful endpoints with JSON responses:
- `GET /api/stars` - Retrieve all earned stars
- `POST /api/stars` - Create new star (requires parent PIN authentication)
- `PATCH /api/stars/:id/refresh-gif` - Update star's GIF to a new random meme (requires parent PIN authentication)
- `GET /api/goals` - Calculate and return goal progress
- `GET /api/tags` - Retrieve all GIF search tags
- `POST /api/tags` - Create new tag (requires parent PIN authentication)
- `DELETE /api/tags/:id` - Delete tag (requires parent PIN authentication)

**Authentication**: Simple PIN-based parental control using custom middleware (`requireParentAuth`). PIN is validated via `X-Parent-Key` header against environment variable `PARENT_PIN` (defaults to "1234").

**Data Storage Strategy**: 
- PostgreSQL database storage (`DatabaseStorage`) using Drizzle ORM
- All stars are persisted to PostgreSQL and survive server restarts
- `IStorage` interface allows future storage backend changes if needed
- Drizzle ORM handles all database operations with type safety

**Business Logic**:
- Goal calculation: Groups stars into 20-star goals, tracking both completed and in-progress goals
- Star creation includes automatic meme fetching from external API using database tags
- Tag management: CRUD operations for customizing GIF search keywords
- Automatic tag initialization on server startup (7 default tags if database is empty)
- Tag normalization: Automatic trim and lowercase conversion to prevent duplicates
- Chronological sorting of stars (newest first)

### Data Storage Solutions

**Database**: PostgreSQL via Neon serverless (@neondatabase/serverless) with WebSocket support for serverless environments.

**ORM**: Drizzle ORM with schema-first approach:
- `stars` table: Stores star records with unique ID, design type, optional meme URL, and timestamp
- `tags` table: Stores GIF search keywords with unique constraint to prevent duplicates
- Schema validation using Zod for runtime type safety
- Migration support configured through `drizzle-kit`

**Schema Design**:
```typescript
stars table:
- id: Auto-generated UUID (primary key)
- designType: Text field for star variant (sparkle, cat, rocket, trophy, rainbow)
- memeUrl: Optional text field for child-friendly meme image
- createdAt: Timestamp with automatic default

tags table:
- id: Auto-generated UUID (primary key)
- name: Text field for tag name (unique, normalized to lowercase)
- createdAt: Timestamp with automatic default
```

**Storage Interface**: Abstracted through `IStorage` interface allowing seamless transition between in-memory (`MemStorage`) and database implementations.

### External Dependencies

**Third-Party APIs**:
- **Giphy Random API**: Fetches animated GIFs from Giphy using the `random` endpoint with child-safe filtering (rating: "g").
- Keywords: Dynamically loaded from PostgreSQL tags table. Default tags: "cat", "poppy playtime", "dinosaur", "star wars", "italian brainrot", "huggy wuggy", "roblox"
- Selects one random tag from database per star as a tag parameter
- Tags are fully customizable through PIN-protected UI
- Returns GIFs from Giphy CDN (media.giphy.com)
- Includes required Giphy attribution in footer ("GIFs powered by GIPHY")
- Error handling with graceful degradation and image loading error fallback

**UI Libraries**:
- **Radix UI**: Headless accessible components (dialogs, accordions, progress bars, etc.)
- **Lucide React**: Icon library for consistent iconography
- **Canvas Confetti**: Celebration animations for goal achievements
- **date-fns**: Date formatting for completed goal timestamps

**Development Tools**:
- **Vite**: Fast development server with HMR, production builds
- **TypeScript**: Type safety across client and server
- **Tailwind CSS**: Utility-first styling with PostCSS processing
- **Wouter**: Minimal routing library

**Build & Deployment**:
- Production build: Vite bundles frontend, esbuild bundles server to ESM format
- Development: Concurrent Vite dev server with Express API proxy
- Session management: `connect-pg-simple` for PostgreSQL-backed sessions (though not actively used in current implementation)

**Environment Configuration**:
- `DATABASE_URL`: PostgreSQL connection string (required for production)
- `PARENT_PIN`: PIN for parental authentication (defaults to "1234")
- `GIPHY_API_KEY`: Required API key for Giphy service
- `NODE_ENV`: Environment detection (development/production)

**Note**: The `MEME_KEYWORDS` environment variable is no longer used. GIF search tags are now managed dynamically through the database and can be customized via the Tags Manager UI (PIN-protected).