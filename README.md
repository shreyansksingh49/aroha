
# Aroha — Student Accommodation Finder

Find a place that feels like home, even when you're away from home.

Aroha is a full-stack web application designed to simplify the process of finding PGs and student accommodation. It connects students with property owners through a centralized platform with intelligent search, property management and enquiry tracking.

## Live Demo

https://aroha-seven.vercel.app

## Key Features

### Student Module
- Student registration and authentication
- Browse available PG listings
- Filter properties by location, budget and accommodation type
- View property details, images and amenities
- Submit accommodation enquiries
- Track enquiry status

### Property Owner Module
- Dedicated owner registration and login
- Property management dashboard
- Add, edit and delete property listings
- View received student enquiries
- Accept or reject enquiries

### Alpha AI Assistant
- Natural language accommodation search
- Budget-based property recommendations
- Recommendations powered by live database records
- AI integration using Groq API

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| AI Integration | Groq API |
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
    C --> E
    C --> F[Groq AI API]
    D --> G[SMTP Email Verification]
```

## Database Design

The application uses three primary database tables:

- `profiles` — User information and account roles.
- `pgs` — Property listings, pricing, amenities and ownership.
- `enquiries` — Student enquiries and their current status.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| GET | `/api/pgs` | Retrieve property listings |
| GET | `/api/pgs/:id` | Retrieve property details |
| POST | `/api/ai/chat` | Generate AI-assisted recommendations |

## Security Measures

- Email-based account verification
- Role-based access control
- PostgreSQL Row Level Security (RLS)
- Property ownership validation
- Restricted access to student enquiries
- Environment-based API credentials
- AI request validation and rate limiting
- Restricted CORS configuration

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

Configure the required database tables, authentication settings and RLS policies in Supabase before running the application.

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

## Future Scope

- Location-based search and map integration
- Distance calculation from colleges
- Property reviews and ratings
- Favourite property listings
- Hometown-based accommodation matching
- Property verification and moderation
- Online booking and payment integration
- Real-time notifications

## Project Limitations

- Sample properties are fictional and intended for demonstration.
- Owner-submitted properties are not independently verified.
- Accepted enquiries do not represent confirmed bookings.
- AI-generated recommendations may contain inaccuracies.
- Free hosting services may experience cold starts or service limitations.

## Academic Purpose

Aroha was developed as an academic full-stack development project to demonstrate practical implementation of frontend development, REST APIs, database management, authentication, authorization, cloud deployment and artificial intelligence integration.

---

**Aroha — Making student accommodation discovery simpler.**
