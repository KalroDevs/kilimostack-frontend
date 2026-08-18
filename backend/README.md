# KilimoSTACK API

Create a virtual environment, install dependencies, run migrations, then start the API:

```powershell
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The Vite application uses `http://localhost:8000/api` by default. Set `VITE_API_URL` in the frontend environment to use another API base URL.

Endpoints include `POST /api/auth/register/`, `POST /api/auth/login/`, `POST /api/auth/refresh/`, `GET /api/auth/me/`, `GET|POST|PUT /api/farmer/profile/`, and authenticated CRUD endpoints at `/api/crops/` and `/api/livestock/`.
