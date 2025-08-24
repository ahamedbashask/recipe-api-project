const fs = require('fs');
const pool = require('./db')

const data = JSON.parse(fs.readFileSync('US_recipes.json'));

// for replacing NaN values to null
Object.values(data).forEach(recipe => {
    recipe.rating = isNaN(recipe.rating) ? null : recipe.rating;
    recipe.prep_time = isNaN(recipe.prep_time) ? null : recipe.prep_time;
    recipe.cook_time = isNaN(recipe.cook_time) ? null : recipe.cook_time;
    recipe.total_time = isNaN(recipe.total_time) ? null : recipe.total_time;
});

async function insertRecipes() {
    for (let recipe of Object.values(data)) {
        try {
            await pool.query(
                `INSERT INTO recipes 
          (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9)`,
                [
                    recipe.cuisine,
                    recipe.title,
                    recipe.rating,
                    recipe.prep_time,
                    recipe.cook_time,
                    recipe.total_time,
                    recipe.description,
                    JSON.stringify(recipe.nutrients),
                    recipe.serves
                ]
            );
        } catch (err) {
            console.error('Error inserting:', err);
        }
    }
    console.log("✅ Insert completed!");
    await pool.end();
}

async function emptyTable() {
    try {
        await pool.query(`DELETE FROM recipes`)
    }
    catch (error) {
        console.log("error on delete: ", err)
    }
    console.log("connection closed and Rows deleted!");
    pool.end();
}

insertRecipes();

// emptyTable();



