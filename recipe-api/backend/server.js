const express = require('express');
const pool = require('./db');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Basic health check
app.get("/", (request, response) => {
    response.send("✅ API is running!");
});


// GET /api/recipes?limit=10&page=1
app.get('/api/recipes', async (request, response) => {
    const page = parseInt(request.query.page) || 1;
    const limit = parseInt(request.query.limit) || 10;
    const offset = (page - 1) * limit;

    const totalRes = await pool.query('SELECT COUNT(*) FROM recipes');
    const total = parseInt(totalRes.rows[0].count);

    const recipesRes = await pool.query(
        'SELECT * FROM recipes ORDER BY rating DESC NULLS LAST LIMIT $1 OFFSET $2',
        [limit, offset]
    );
    response.json({
        page,
        limit,
        total,
        data: recipesRes.rows
    });
});


// GET /api/recipes/search?title=pasta&cuisine=Italian&rating=>=4
app.get("/api/recipes/search", async (req, res) => {
  try {
    const { title, cuisine, rating } = req.query;

    let query = "SELECT * FROM recipes WHERE 1=1";
    let values = [];
    let index = 1; // parameter counter

    if (title) {
      query += ` AND title ILIKE $${index}`;
      values.push(`%${title}%`);
      index++;
    }

    if (cuisine) {
      query += ` AND cuisine = $${index}`;
      values.push(cuisine);
      index++;
    }

    if (rating) {
      // Example: ">=4"
      const operator = rating.match(/(>=|<=|=|>|<)/)[0];
      const number = rating.match(/\d+/)[0];

      query += ` AND rating ${operator} $${index}`;
      values.push(number);
      index++;
    }

    const result = await pool.query(query, values);
    console.log(values)
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Search error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
