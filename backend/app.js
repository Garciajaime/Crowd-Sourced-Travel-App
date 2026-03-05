// Citations
// Express Boilerplate
// Date: 02/16/2026
// Code based on: https://www.geeksforgeeks.org/node-js/steps-to-create-an-express-js-application/

// Database connection using connector.js
// Date: 02/16/2026
// Code based on: https://chatgpt.com/share/699393d1-06a8-800f-8920-20bcde907b28

// Releasing Pool Connection for Queries
// Date: 02/17/2026
// Code from: https://sidorares.github.io/node-mysql2/docs#using-connection-pools

import { pool } from "./connector.js";
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Database Connection Test
app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT NOW();");
    res.json(rows[0]);

    pool.releaseConnection(conn);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Regular Server Test
app.get("/", (req, res) => {
  res.status(200);
  res.send("Welcome to root URL of Server");
});

// return 10 most recently added experiences for the home page feed
app.get("/experiences", async (req, res) => {
  try {
    const [rows, fields] = await pool.query(
      `
      WITH ratings as (
        SELECT 
          experience_id,
          ROUND(AVG(rating), 1) as avg_rating,
          COUNT(*) as num_ratings
        FROM
          ExperienceRatings
        GROUP BY
          experience_id
      )
      SELECT 
        e.title,
        e.description,
        CONCAT(e.lat, ", ", e.lon) as geolocation,
        e.image,
        t.name as trip_name,
        CONCAT(u.first_name, " ", u.last_name) as created_by,
        u.user_name,
        DATE_FORMAT(e.create_datetime, '%Y-%m-%d') as date,
        r.avg_rating,
        r.num_ratings,
        e.id
      FROM
        Experiences e
      INNER JOIN 
        Trips t on t.id = e.trip_id
      INNER JOIN 
        Users u on u.id = t.user_id 
      LEFT JOIN
        ratings r on r.experience_id = e.id
      ORDER BY
        -- so feed is in reverse chronological order
        e.create_datetime DESC
      LIMIT 
        10;
      `,
    );
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search experiences by keyword or location
app.get("/experiences/search", async (req, res) => {
  try {
    const { query } = req.query;
    const searchTerm = `%${query}%`;

    const [rows] = await pool.query(
      `
      WITH ratings as (
        SELECT 
          experience_id,
          ROUND(AVG(rating), 1) as avg_rating,
          COUNT(*) as num_ratings
        FROM
          ExperienceRatings
        GROUP BY
          experience_id
      )
      SELECT 
        e.title,
        e.description,
        CONCAT(e.lat, ", ", e.lon) as geolocation,
        e.image,
        t.name as trip_name,
        CONCAT(u.first_name, " ", u.last_name) as created_by,
        u.user_name,
        DATE_FORMAT(e.create_datetime, '%Y-%m-%d') as date,
        r.avg_rating,
        r.num_ratings,
        e.id
      FROM
        Experiences e
      INNER JOIN 
        Trips t on t.id = e.trip_id
      INNER JOIN 
        Users u on u.id = t.user_id 
      INNER JOIN
        ratings r on r.experience_id = e.id
      WHERE
        e.title LIKE ? OR
        e.description LIKE ? OR
        CONCAT(e.lat, ", ", e.lon) LIKE ? OR
        t.name LIKE ?
      ORDER BY
        e.create_datetime DESC
      LIMIT 20;
      `,
      [searchTerm, searchTerm, searchTerm, searchTerm],
    );

    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Editing an experience (updating)
app.put("/experiences", async (req, res) => {
  console.log(req.body);
  try {
    const { originalTitle, title, description, lat, lon } = req.body;

    const [rows] = await pool.query(
      `UPDATE Experiences
      SET title = ?,
	    description = ?,
 	    lat = ?,
 	    lon = ?
      WHERE
        title = ?`,
      [title, description, lat, lon, originalTitle],
    );

    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// submit a new rating
app.post(
  "/rate-experience/:experience_id/:user_id/:rating",
  async (req, res) => {
    try {
      const { experience_id, user_id, rating } = req.params;
      // if the user has already rated this, update the rating
      const [result] = await pool.query(
        `UPDATE 
        ExperienceRatings 
       SET 
        rating = ? 
       WHERE 
        user_id = ? AND 
        experience_id = ?`,
        [rating, user_id, experience_id],
      );
      // If no rows were updated, add the new rating
      if (result.affectedRows === 0) {
        await pool.query("INSERT INTO ExperienceRatings VALUES (?, ?, ?)", [
          user_id,
          experience_id,
          rating,
        ]);
      }
      res.status(200).json({ succes: true });
    } catch (err) {
      console.log(err);
      res.status(500).json({ error: err.message });
    }
  },
);

// create an experience
app.post("/create-experience/", async (req, res) => {
  try {
    const body = req.body;
    const [result] = await pool.query(
      `INSERT INTO Experiences (title, create_datetime, description, lat, lon, trip_id)
       VALUES (?, ?, ?, ?, ?, (SELECT id FROM Trips WHERE name = ?))`,
      [
        body.title,
        body.datetime,
        body.description,
        body.lat,
        body.lon,
        body.tripName,
      ],
    );
    res.status(200).json({ id: result.insertId });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, (error) => {
  if (!error)
    console.log(
      `Server is Successfully Running, and App is listening on port ` + PORT,
    );
  else console.log("Error occurred, server can't start", error);
});
