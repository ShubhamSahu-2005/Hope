# Hope: Job & Skill Tracking Application

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/shubhamsahu2005s-projects/v0-job-tracking-website)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/moT65gsgnLD)

## Overview

Hope is a modern web application built with Next.js 14 that helps users track their job applications and skill development journey. The application provides a clean, intuitive interface for managing job applications and skills, with features like status tracking, detailed notes, and progress monitoring.

## Features

### Job Tracking
- Track job applications with detailed information
- Record company, position, location, and salary details
- Monitor application status
- Add notes and important links
- Track application dates and updates

### Skill Management
- Log and track skills development
- Categorize skills by type
- Record proficiency levels
- Track learning progress
- Add learning resources and notes

### User Experience
- Clean, modern interface with animations
- Responsive design for all devices
- Dark/light theme support
- Real-time updates
- Secure authentication via Clerk

## Technology Stack

- **Frontend**: Next.js 14, React 19.2, TailwindCSS
- **Backend**: Next.js Server Components & Actions
- **Database**: MongoDB
- **Authentication**: Clerk
- **UI Components**: Radix UI
- **Styling**: TailwindCSS with custom animations
- **State Management**: React Hooks & Server Actions
- **Deployment**: Vercel

## Project Structure

```
├── app/                # Next.js app directory
│   ├── actions/       # Server actions
│   ├── jobs/          # Job tracking pages
│   └── skills/        # Skills tracking pages
├── components/        # React components
│   ├── ui/           # Reusable UI components
│   └── ...           # Feature-specific components
├── lib/              # Core utilities
│   ├── db.ts         # Database connection
│   ├── models.ts     # Data models
│   └── utils.ts      # Helper functions
```

## Data Models

### Job
- User ID
- Title
- Company
- Description
- Status
- Location
- Salary Range
- Job URL
- Applied Date
- Notes

### Skill
- User ID
- Name
- Category
- Description
- Proficiency Level
- Learning Status
- Started Date
- Resources
- Notes

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Set up environment variables:
   - MongoDB connection string
   - Clerk authentication keys
4. Run the development server:
   ```bash
   pnpm dev
   ```

## Deployment

This project is deployed on Vercel. Each commit to the main branch triggers an automatic deployment.

Live URL: [https://vercel.com/shubhamsahu2005s-projects/v0-job-tracking-website](https://vercel.com/shubhamsahu2005s-projects/v0-job-tracking-website)

## Contributing

This project is built with [v0.app](https://v0.app). Changes are automatically synced between v0.app and this repository. To contribute:

1. Make changes in v0.app: [Project Link](https://v0.app/chat/projects/moT65gsgnLD)
2. Changes will automatically sync to this repository
3. Vercel will deploy the updated version

## License

This project is private and not open for public use or distribution.
