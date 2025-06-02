# Klaviyo Manager

Klaviyo Manager is a full-stack application for managing Klaviyo profiles. It consists of a Rails API backend and an Angular frontend.

## Project Structure

- **Backend**: Rails 8.0 API-only application
- **Frontend**: Angular 19.2 application (located in `klaviyo-manager-frontend/`)

## Getting Started

### Prerequisites

- Ruby 3.4.2
- Node.js and npm
- PostgreSQL

### Backend Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   bundle install
   ```
3. Set up the database:
   ```bash
   bin/rails db:create db:migrate db:seed
   ```
4. Start the Rails server:
   ```bash
   bin/rails server
   ```

The API will be available at http://localhost:3000

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd klaviyo-manager-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   ng serve
   ```

The Angular application will be available at http://localhost:4200

## Features

- Profile management
- Profile tagging
- Engagement tracking

## API Endpoints

- `GET /profiles` - List all profiles
- `POST /profiles/tag` - Tag selected profiles

## Development

### Running Tests

Backend:
```bash
bundle exec rspec
```

Frontend:
```bash
cd klaviyo-manager-frontend
ng test
```

## Technologies

- **Backend**: Rails 8, PostgreSQL, RSpec, FactoryBot
- **Frontend**: Angular 19, Angular Material, Jasmine

## Notes

This is a development-only application and is not intended for production deployment.