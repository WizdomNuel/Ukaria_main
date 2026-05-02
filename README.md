# Ukaria Web Platform: Master Documentation

Ukaria is an AI-powered learning platform designed to combine intelligent technology with human teaching expertise to help students master their subjects and reach their full academic potential across Africa.

This document serves as the master overview of the project's current state, codebase structure, roadmaps, and infrastructure scaling plans.

---

## 📦 Current State: What is Done

The foundational application has been built and structured for scale. Current features include:

*   **Frontend Framework**: React 18+ powered by Vite for rapid development.
*   **Routing & Layout**: Fully functional Role-based routing system separating public marketing pages from protected dashboards (Admin, Teacher, Student) using React Router.
*   **Authentication**: Integrated Firebase Authentication (Google OAuth & Email/Password scaffolding) with protected route guards (`AuthContext`).
*   **UI/UX & Theming**: Custom-styled Tailwind CSS integration combined with `shadcn/ui` primitives. Includes fully responsive layouts, dark/light mode toggling, and professional color branding.
*   **Public Portal**: High-conversion landing page, course catalogs, and teacher recruitment funnels.
*   **Role Dashboards**: 
    *   *Student*: Gamified dashboard, course tracking, active assignments, and an interactive AI Tutor interface.
    *   *Teacher*: Course management, live session controls, assignment grading, and earnings analytics.
    *   *Admin*: User management, platform analytics, and platform-wide announcements.
*   **Mock & Live Data**: Baseline architecture ready for live data, currently utilizing structured `mockData.ts` to allow rapid UI iteration alongside initial Firebase Firestore wiring.

---

## 🚧 Roadmap: What is Yet to be Done

To reach complete production readiness, the following features remain in the backlog:

### Phase 1: Data Integration & Core Workflows
*   **Firestore Migration**: Replace all `mockData.ts` usage with live, real-time Firestore listeners. Work is heavily underway, but full DB hookups for Courses and modules are pending.
*   **Course Creation Engine**: Build the multi-step form and rich text editor for teachers to upload and structure their curriculum.
*   **File Uploads**: Integrate Firebase Storage (or AWS S3) for handling video lectures, PDF assignments, and profile images.

### Phase 2: Live Interaction & AI
*   **Real-time Video Classrooms**: Integrate a WebRTC provider (e.g., LiveKit, Agora, or Zoom Video SDK) seamlessly into the `LiveSessionRoom`.
*   **Live AI Tutor**: Connect the frontend chat UI to a backend endpoint running the Gemini API with RAG (Retrieval-Augmented Generation) trained on the specific course material.
*   **AI Teacher Tools**: Implement the "AI Quiz Generator", "AI Grading Assistant", and "Curriculum Builder" connected to actual LLM prompts via a secure backend.

### Phase 3: Monetization & Analytics
*   **Payment Gateway**: Integrate localized payment systems (Paystack/Flutterwave for African markets, Stripe for international) to handle student subscriptions and teacher payouts.
*   **Deep Gamification**: Implement the backend ledger for XP points, badge unlocking logic, and real-time global leaderboards.

---

## 🏗️ Architectural Overview & Folder Structure

The codebase follows a **Domain-Driven Directory Structure**, optimizing for maintainability.

```text
/src
 ├── /components        # Reusable UI & Layout Components
 │   ├── /common        # Core application components (e.g., WelcomeScreen)
 │   ├── /ui            # Base/dumb components (shadcn ui) (Button, Input, Card)
 │   ├── /layout        # Application layouts (Navbar, Sidebar, Footer, etc.)
 │   ├── /chat          # Domain-specific components (ChatWidget, AIChatBot)
 │   └── /dashboard     # Dashboard-specific partials (Announcements, Gamification)
 ├── /config            # Third-party service configurations (Firebase)
 ├── /contexts          # Global React state providers (Auth, Theme)
 ├── /data              # Static data sources and mocks
 ├── /lib               # Utilities and global helpers (cn tailwind merge, etc.)
 └── /pages             # Page-level components mapped to Routes
     ├── /auth          # Authentication-related views
     ├── /dashboard     # Protected dashboard views, grouped by role
     │   ├── /admin
     │   ├── /student
     │   ├── /teacher
     │   └── /shared    # Views shared across multiple roles
     └── /public        # Public-facing marketing and landing pages
```

---

## 🚀 Scaling Strategy

As the platform grows, the frontend and codebase architecture will scale using these principles:

1. **Strict Service Layer (Client-Side):**
   Direct `firebase/firestore` queries currently reside inside page components for prototyping speed. The immediate next scaling step is extracting them into `src/services/` (e.g., `CourseService.ts`, `UserService.ts`) to centralize all data-fetching logic and schema validation.

2. **State Management Migration:**
   Currently utilizing React Context for auth/theme. As global state complexity increases (e.g., managing complex video room states, global notification queues), we will implement targeted atomic state (e.g., `Zustand`) or `React Query` for robust server-state caching and refetching.

3. **Performance & Bundle Optimization:**
   - **Route-based Code Splitting**: Utilizing `React.lazy()` for dashboard modules so Public users don't download Teacher or Admin dashboard code when they land on the marketing pages.
   - **Asset Optimization**: Moving all heavy media to edge CDNs.

---

## ☁️ Infrastructure & Future Development Plans

### Current Infrastructure
*   **Hosting**: Serverless Static SPA hosting (Vite build output on Cloud Run / Route to CDN).
*   **Database**: Platform entirely backed by standard Firebase (Auth, Firestore backend-as-a-service).

### Mid-Term Infrastructure (Next 6 Months)
*   **Backend for Frontend (BFF)**: We will transition from a pure Client-to-Firebase architecture to introducing a **Node.js/Express API layer** (or Firebase Cloud Functions). 
    *   *Why?* Securely interacting with the Gemini API (hiding API keys), processing server-side Webhook events (from Stripe/Paystack), and executing heavy batch operations.
*   **Search Infrastructure**: Implement **Algolia or Typesense** synced with Firestore to power typo-tolerant, instant search across thousands of courses and interactive transcripts.

### Long-Term Scale (1-3 Years)
*   **Microservices Transition**: Isolate high-compute domains. E.g., the AI Chatbot backend transitions to an independent Python/FastAPI microservice optimized for low-latency streaming and heavy RAG vector database queries (Pinecone/Milvus).
*   **Regional Edge Caching**: To serve students in low-bandwidth areas efficiently, infrastructure will shift to aggressive Edge caching (Cloudflare Workers / AWS CloudFront) localized specifically to African data centers to reduce video-streaming latency.
*   **Offline-First Capabilities**: Expanding PWA (Progressive Web App) capabilities. Storing course modules in IndexedDB so students can sync lectures over WiFi and watch/study offline.
