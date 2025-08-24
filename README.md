# Recipe Explorer

A full-stack application to parse, store, query, and view large-scale recipe data. Built with **React**, **Node.js/Express**, and **PostgreSQL**.

## Features

- Parse a large JSON dataset of recipes.
- Store recipes in a PostgreSQL database.
- RESTful API with flexible filtering, pagination, and search.
- React-based frontend with filters, pagination, and a detail view drawer.
- Modern styling with Tailwind CSS and Material-UI.

---

## Tech Stack

- **Frontend:** React, Tailwind CSS (CDN), Material-UI
- **Backend:** Node.js, Express, pg (PostgreSQL)
- **Database:** PostgreSQL

---

## Setup Instructions

### 1. Clone the Repository
-git clone https://github.com/yourusername/recipe-explorer.gitcd 
-recipe-explorer

### 2. Configure and Setup Backend

1. Go to backend directory:
   - cd backend

3. Install dependencies:
   - npm install


5. Create a `.env` file for your database:
   -DATABASE_URL=postgresql://username:password@localhost:5432/recipes_db
   -PORT=4000


7. Set up your PostgreSQL database:

- Create a database:
  ```
  CREATE DATABASE recipes_db;
  ```
- Run the schema:
  ```
  psql -d recipes_db -f schema.sql
  ```

5. Place the provided `US_recipes.json` file into the `backend` directory.
   

7. Parse and insert the data:
   -node parse_and_insert.js


8. Start the backend server:
   - node server.js

The backend runs on `http://localhost:4000`.

---

### 3. Configure and Setup Frontend

1. Go to frontend directory:
   - cd ..
   - cd frontend


3. Install dependencies:
   - npm install


5. Start the frontend:
   - npm start

The app runs on `http://localhost:3000`.

---

## API Documentation

### Get Paginated Recipes
- GET /api/recipes?page=1&limit=10

**Response:**
{
"page": 1,
"limit": 10,
"total": 8450,
"data": [ ... ]
}


### Search Recipes
- GET /api/recipes/search?title=pie&cuisine=Italian&rating=>=4.5&total_time=<=60

**Query Parameters Supported:**
- `title`: Partial match (case-insensitive)
- `cuisine`: Exact match
- `rating`: `>=4`, `<=3.5`, etc
- `total_time`: `<=60`, `=30`, etc
- `calories`: filter by calories inside nutrients, e.g., `<=400`

**Response:**
  {
    "data": [ ... ]
  }


## Frontend Features

- **Table**: Lists recipes with Title, Cuisine, Rating, Total Time, and Serves.
- **Filters**: Filter recipes by title, cuisine, rating, and time.
- **Pagination**: Select results per page; navigate between pages.
- **Detail Drawer**: Click a table row to see recipe details and nutrient breakdown.

---

## Project Structure
  recipe-api/
│
├── backend/
│ ├── server.js
| ├── db.js
│ ├── parse_and_insert.js
│ ├── schema.sql
│ ├── US_recipes.json
│ ├── .env
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── App.js
│ │ └── components/
│ │ └── RecipeTable.js
│ └── package.json
│
└── README.md


---

## Notes

- Ensure PostgreSQL is running before inserting or querying data.
- Frontend expects backend API at `http://localhost:4000` by default—modify API URLs if deploying elsewhere.
- All secrets and sensitive values should be placed in `.env` (and this file should be in `.gitignore`).

---

## License

MIT

---


