
# Aroha — Student Accommodation Finder

> Find a place that feels like home, even when you're away from home.

Aroha is a full-stack web application designed to simplify student accommodation discovery. It connects students with property owners through a centralized platform featuring intelligent property search, hometown-based matching, AI-assisted recommendations, property management and enquiry tracking.

## Live Demo

- Production: https://aroha-seven.vercel.app
- Hometown Matching Preview: https://aroha-git-feature-hometown-matching-alpha-35a1.vercel.app

The hometown matching feature is currently available in the preview deployment and is undergoing final multi-user testing.

## Problem Statement

Students moving to unfamiliar cities often face difficulties finding suitable accommodation within their budget. Existing accommodation platforms primarily focus on location, pricing and facilities, while overlooking the importance of familiar communities and social comfort.

Aroha aims to address this gap through a combination of intelligent accommodation discovery and hometown-based matching.

## Key Features

### Student Module

- Student registration and authentication
- Browse available PG listings
- Filter properties by location, budget and accommodation type
- View property details, images and amenities
- Submit accommodation enquiries
- Track enquiry status
- Discover accommodation through hometown matching

### Hometown Matching — Aroha Connect

Aroha Connect is the unique feature of Aroha that helps students discover accommodation where participating students from their hometown have registered their stay.

#### How It Works

1. Students provide their hometown during registration or through Hometown Connect.
2. Existing residents voluntarily register their current PG.
3. Students provide consent to participate in hometown matching.
4. The matching algorithm identifies properties with at least three other participating students from the same hometown.
5. Students enable the Hometown Matching filter to discover matching properties.

#### Matching Rules

- Minimum three other participating residents from the same hometown
- Case-insensitive hometown comparison
- Whitespace normalization
- Exclusion of the searching student's own residency
- Integration with location, budget and accommodation type filters
- Voluntary participation and residency removal
- Matching responses contain property IDs rather than resident identities

Residency information is self-reported and is not independently verified.

### Property Owner Module

- Dedicated owner registration and login
- Property management dashboard
- Add, edit and delete property listings
- View received student enquiries
- Accept or reject enquiries

### Alpha AI Assistant

- Natural language accommodation search
- Budget-based property recommendations
- Recommendations based on live database records
- AI integration using Groq API
- Validation of recommended property IDs against database records

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Matching Engine | PostgreSQL Functions and Supabase RPC |
| AI Integration | Groq API |
| AI Model | GPT-OSS-120B |
| Email Verification | Gmail SMTP |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Version Control | Git and GitHub |

## System Architecture

```mermaid
flowchart TD
    A[Student / Property Owner] --> B[React Frontend]
    B --> C[Express REST API]
    B --> D[Supabase Auth]
    B --> E[Supabase PostgreSQL]
    B --> H[Hometown Matching RPC]
    H --> E
    C --> E
    C --> F[Groq AI API]
    D --> G[SMTP Email Verification]
```

The React frontend communicates with the Express backend for public property listings and AI-assisted recommendations.

Authentication, authorized property management, enquiries and residency registration use Supabase directly with database-level access policies.

Hometown matching is performed through a PostgreSQL function exposed using Supabase RPC.

## Database Design

The application uses four primary database tables.

| Table | Purpose |
|---|---|
| profiles | User information, account roles and hometown |
| pgs | Property listings, pricing, amenities and ownership |
| enquiries | Student enquiries and their current status |
| student_residencies | Student residency registration and matching consent |

### Entity Relationships

```mermaid
erDiagram
    PROFILES ||--o{ PGS : owns
    PROFILES ||--o{ ENQUIRIES : submits
    PGS ||--o{ ENQUIRIES : receives
    PROFILES ||--o| STUDENT_RESIDENCIES : registers
    PGS ||--o{ STUDENT_RESIDENCIES : accommodates
```

Each student can register a maximum of one current residency.

## API Endpoints

### Express REST API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| GET | `/api/pgs` | Retrieve property listings |
| GET | `/api/pgs/:id` | Retrieve property details |
| POST | `/api/ai/chat` | Generate AI-assisted recommendations |

### Supabase RPC

| Function | Description |
|---|---|
| `get_hometown_matches()` | Returns property IDs satisfying hometown matching requirements for the authenticated student |

## Security Measures

- Email-based account verification
- Role-based access control
- PostgreSQL Row Level Security (RLS)
- Property ownership validation
- Restricted access to student enquiries
- Environment-based API credentials
- AI request validation and rate limiting
- Restricted CORS configuration
- Student-specific residency access policies
- Voluntary hometown matching participation
- Minimum group-size threshold for hometown matching
- Restricted execution permissions for the matching function

These measures provide basic application security and privacy controls. The application has not undergone an independent security audit.

## Local Installation

### Prerequisites

- Node.js 24.x
- npm
- Git
- Supabase project
- Groq API key

### Clone the repository

```bash
git clone https://github.com/shreyansksingh49/aroha.git
cd aroha
npm install
```

To access the hometown matching preview source before its production release:

```bash
git switch feature/hometown-matching
```

### Frontend environment variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
VITE_API_URL=http://localhost:5000
```

### Backend environment variables

Create a `.env` file inside the `server` directory:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_PUBLISHABLE_KEY=your_publishable_key
GROQ_API_KEY=your_groq_api_key
```

Optional deployment configuration:

```env
FRONTEND_URL=your_production_frontend_url
PREVIEW_FRONTEND_URL=your_approved_preview_frontend_url
```

Configure the required database tables, authentication settings, RLS policies and hometown matching function in Supabase before running the application.

### Start the backend

```bash
npm start
```

### Start the frontend

Open a separate terminal:

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:5000

On Windows, use `npm.cmd` if PowerShell execution policies prevent npm commands from running.

### Production Build

```bash
npm run build
```

## Testing and Deployment

The application is deployed using Vercel for the frontend and Render for the backend.

The hometown matching feature was developed in a separate Git branch to minimize disruption to the existing production application.

Completed hometown feature testing includes:

- 10 residency registration tests
- 11 hometown filter and regression tests
- 8 cloud preview functionality tests
- Successful production build
- Production dependency audit with zero reported vulnerabilities at the time of testing

Pending verification:

- Positive matching across multiple student accounts
- Minimum group-size threshold validation
- Self-exclusion and normalization tests
- Multi-user privacy and access control tests
- Final production release verification

## Future Scope

- Location-based search and map integration
- Distance calculation from colleges
- Property reviews and ratings
- Favourite property listings
- Verified student residency
- Improved hometown spelling and regional matching
- Property verification and moderation
- Direct property image uploads
- Online booking and payment integration
- Real-time notifications

## Project Limitations

- Sample properties are fictional and intended for demonstration.
- Owner-submitted properties are not independently verified.
- Student residency information is self-reported.
- Hometown matching depends on voluntary participation.
- Matching requires sufficiently similar hometown entries.
- Group-size thresholds do not guarantee complete anonymity.
- Accepted enquiries do not represent confirmed bookings.
- AI-generated recommendations may contain inaccuracies.
- Free hosting services may experience cold starts or service limitations.
- Preview and production currently share the same database.

## Academic Purpose

Aroha was developed as an academic full-stack development project to demonstrate practical implementation of frontend development, REST APIs, database management, authentication, authorization, cloud deployment, artificial intelligence integration and privacy-aware hometown matching.

---

**Aroha — Find a place. Find familiar faces. Feel at home.**
