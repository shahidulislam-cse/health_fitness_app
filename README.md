# Health Fitness App

A full-stack health and fitness tracking app with a Django REST API backend and a React + Tailwind + daisyUI frontend. Track activities, nutrition, and goals from a single dashboard.

## Tech Stack

- Backend: Django, Django REST Framework, PostgreSQL
- Frontend: React (Vite), Tailwind CSS, daisyUI

## Project Structure

- backend/ -> Django project (core) + fitness app
- frontend/fitness-frontend/ -> React (Vite) UI

## Prerequisites

- Python 3.11+ (recommended)
- Node.js 18+ and npm
- PostgreSQL running locally

## Backend Setup (Windows)

1) Create and activate virtual environment

```
cd backend
python -m venv venv
venv\Scripts\activate
```

2) Install Python dependencies

```
pip install -r requirements.txt
```

3) Configure environment variables

Create backend/.env with:

```
DB_NAME=health_fitness
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=127.0.0.1
DB_PORT=5432
```

4) Run migrations

```
python manage.py makemigrations
python manage.py migrate
```

5) Create admin user

```
python manage.py createsuperuser
```

6) Start the API server

```
python manage.py runserver
```

API base: http://127.0.0.1:8000/api/

## Frontend Setup (Windows)

1) Install dependencies

```
cd frontend\fitness-frontend
npm install
```

2) Start the dev server

```
npm run dev
```

Frontend dev server: http://localhost:5173/

## Environment Variables (Frontend)

Optional: create frontend/fitness-frontend/.env

```
VITE_API_BASE=http://127.0.0.1:8000/api
```

## API Endpoints

- Profiles: /api/profiles/
- Activities: /api/activities/
- Nutrition: /api/nutrition/
- Goals: /api/goals/

## Example Requests

Create an activity:

```
POST /api/activities/
{
  "user": 1,
  "activity_type": "Running",
  "duration": 45,
  "distance": 6.2,
  "calories_burned": 420
}
```

Create nutrition:

```
POST /api/nutrition/
{
  "user": 1,
  "meal_type": "Lunch",
  "food_item": "Grilled chicken bowl",
  "quantity": 1,
  "calories": 540
}
```

Create a goal:

```
POST /api/goals/
{
  "user": 1,
  "goal_type": "Weight loss",
  "target_value": 10,
  "progress": 3,
  "deadline": "2026-12-31"
}
```

## Notes

- Create users in Django admin before using the Quick Add forms.
- If the frontend shows API Offline, verify the backend server is running.
- For CORS, the backend is configured to allow all origins for development.

## Development Tips

- Use Django admin for fast data seeding: http://127.0.0.1:8000/admin/
- Keep backend/.env out of version control (already in .gitignore).

## License

MIT
