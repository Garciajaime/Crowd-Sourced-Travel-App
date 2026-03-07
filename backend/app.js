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

// Uploading File to Google Cloud Storage
// Date: 02/21/26
// Code based on: https://share.google/aimode/hF5SZeyQEP1idnFNG

// Creating user within Auth0
// Date: 03/04/26
// Based on: https://chatgpt.com/share/69a8b608-82a4-800f-84cd-573fc2843d04

import { pool } from "./connector.js";
import express from "express";
import cors from "cors";
import { Storage } from "@google-cloud/storage";
import multer from "multer";
import { ManagementClient } from "auth0";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Set up Connection with Auth0 Machine App
const management = new ManagementClient({
  domain: process.env.REACT_APP_AUTH0_DOMAIN,
  clientId: process.env.MACHINE_APP_AUTH0_CLIENT_ID,
  clientSecret: process.env.MACHINE_APP_AUTH0_CLIENT_SECRET,
});

// Creates a Google Cloud Storage client
const storage = new Storage({
  projectId: "crowd-sourced-travel-app",
});

const bucketName = "crowd-sourced-travel-images";
const bucket = storage.bucket(bucketName);

// Configure Multer to store files in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // Optional: limit file size to 5MB
  },
});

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

// User Creation
app.post("/create-account", upload.none(), async (req, res) => {
  // Access the form data from req.body
  console.log(req.body);
  try {
    const { firstName, lastName, email, password } = req.body;
    // Create New User within Auth0
    const user = await management.users.create({
      connection: "Username-Password-Authentication",
      email,
      password,
    });
    //res.status(201).json(user);
    // Create New User within MySQL DB
    const newUserSub = user.user_id;
    const [rows] = await pool.query(
      `INSERT INTO Users (first_name, last_name, user_name)
       VALUES (?, ?, ?)`,
      [firstName, lastName, newUserSub],
    );
  } catch (error) {
    console.log("FULL ERROR:", error);
    res.status(error.status || 500).json({
      message: error.message,
      error: error.body || null,
    });
  }
  res.status(200).send("Form submitted successfully!");
  console.log("No errors for user creation!!!");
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

// Upload file to Google Cloud Storage
app.post("/upload", upload.single("filetoupload"), (req, res, next) => {
  if (!req.file) {
    res.status(400).send("No file uploaded.");
    return;
  }

  // Create a new blob (file) in the bucket
  const blob = bucket.file(req.file.originalname);

  // Create a write stream to the bucket file
  const blobStream = blob.createWriteStream({
    metadata: {
      contentType: req.file.mimetype,
    },
  });

  blobStream.on("error", (err) => {
    next(err);
  });

  blobStream.on("finish", async () => {
    // The file is uploaded to GCS
    // Make the image public if you want to access it directly via URL

    // Construct the public URL
    const publicUrl = `https://storage.googleapis.com/crowd-sourced-travel-images/${blob.name}`;
    const successObj = {
      success: true,
      url: publicUrl,
    };
    res.status(200).json(successObj);
  });

  // Pipe the file buffer from memory to the GCS write stream
  blobStream.end(req.file.buffer);
});

// Handles errors
app.use((err, req, res, next) => {
  console.error("FULL ERROR:", err);
  res.status(500).json({
    message: err.message,
    error: err,
  });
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

// Delete an Experience
app.delete("/experiences/:id", async (req, res) => {
  const id = req.params.id;

  try {
    await pool.query(
      `DELETE FROM Experiences WHERE id = ?`,
      [id]
    );

    res.status(200).json({ message: "Experience deleted" });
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
      `INSERT INTO Experiences
      (title, create_datetime, description, lat, lon, image, trip_id)
      VALUES (?, ?, ?, ?, ?, ?, (SELECT id FROM Trips WHERE name = ?))`,
      [
        body.title,
        body.datetime,
        body.description,
        body.lat,
        body.lon,
        body.fileName,
        body.tripName,
      ],
    );
    res.status(200).json({ id: result.insertId });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/get-user-id/:sub", async (req, res) => {
  const { sub } = req.params;
  try {
    const [rows] = await pool.query(
      `
      SELECT 
        id
      FROM
        Users
      WHERE 
        user_name = ?
      `,
      [sub],
    );
    res.status(200).json(rows[0].id);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/add-trip", async (req, res) => {
  const { tripName, startDate, endDate, userName } = req.body;
  try {
    const [rows] = await pool.query(
      `
      INSERT INTO Trips(name, date_from, date_to, user_id)
      VALUES(?, ?, ?,
      (SELECT id FROM Users WHERE user_name = ?))
      `,
      [tripName, startDate, endDate, userName],
    );
    res.status(200).json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/my-trips/:sub", async (req, res) => {
  const { sub } = req.params;
  try {
    const [rows] = await pool.query(
      `
      SELECT
          t.name,
          DATE_FORMAT(t.date_from, '%Y-%m-%d') as date_from,
          DATE_FORMAT(t.date_to, '%Y-%m-%d') as date_to,
          u.first_name,
          u.last_name
      FROM
          Trips t
      INNER JOIN
          Users u on u.id = t.user_id
      WHERE
          t.user_id = (SELECT id FROM Users WHERE user_name = ?)
      `,
      [sub],
    );
    res.status(200).json(rows);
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
