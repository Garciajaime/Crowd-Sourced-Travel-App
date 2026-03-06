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

<<<<<<< image-upload-frontend
// Uploading File to Google Cloud Storage
// Date: 02/21/26
// Code based on: https://share.google/aimode/hF5SZeyQEP1idnFNG
=======
// Creating user within Auth0
// Date: 03/04/26
// Based on: https://chatgpt.com/share/69a8b608-82a4-800f-84cd-573fc2843d04
>>>>>>> main

import { pool } from "./connector.js";
import express from "express";
import cors from "cors";
<<<<<<< image-upload-frontend
import { Storage } from '@google-cloud/storage';
import multer from 'multer';
=======
import multer from 'multer';
import { ManagementClient } from "auth0";
>>>>>>> main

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

// Configure Multer to store files in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // Optional: limit file size to 5MB
  },
});

// Creates a Google Cloud Storage client
const storage = new Storage({
  projectId: 'crowd-sourced-travel-app'
});

const bucketName = 'crowd-sourced-travel-images'; 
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
app.post('/create-account', upload.none(), async (req, res) => {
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
      [firstName, lastName, newUserSub]
    );
  } catch (error) {
    console.log("FULL ERROR:", error);
    res.status(error.status || 500).json({
      message: error.message,
      error: error.body || null,
    });
  }
  res.status(200).send('Form submitted successfully!');
  console.log("No errors for user creation!!!");
});

// return 10 most recently added experiences for the home page feed
app.get("/experiences", async (req, res) => {
  try {
    const [rows, fields] = await pool.query(
      `
      SELECT 
        e.title,
        e.description,
        CONCAT(e.lat, ", ", e.lon) as geolocation,
        e.image,
        t.name as trip_name,
        CONCAT(u.first_name, " ", u.last_name) as created_by,
        u.user_name,
        DATE_FORMAT(e.create_datetime, '%Y-%m-%d') as date
      FROM
        Experiences e
      INNER JOIN 
        Trips t on t.id = e.trip_id
      INNER JOIN 
        Users u on u.id = t.user_id 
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

<<<<<<< image-upload-frontend
// Upload file to Google Cloud Storage 
app.post('/upload', upload.single('filetoupload'), (req, res, next) => {
  if (!req.file) {
    res.status(400).send('No file uploaded.');
    return;
  }

  // Create a new blob (file) in the bucket
  const blob = bucket.file(req.file.originalname);
  
  // Create a write stream to the bucket file
  const blobStream = blob.createWriteStream({
    metadata: {
      contentType: req.file.mimetype,
    }
  });

  blobStream.on('error', (err) => {
    next(err);
  });

  blobStream.on('finish', async () => {
    // The file is uploaded to GCS
    // Make the image public if you want to access it directly via URL
    
    // Construct the public URL
    const publicUrl = `https://storage.googleapis.com/crowd-sourced-travel-images/${blob.name}`;
    const successObj = {
                  success: true,
                  url: publicUrl
    }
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
    error: err
  });
});

=======
// Search experiences by keyword or location
app.get("/experiences/search", async (req, res) => {
  try {
    const { query } = req.query;
    const searchTerm = `%${query}%`;

    const [rows] = await pool.query(
      `
      SELECT 
        e.title,
        e.description,
        CONCAT(e.lat, ", ", e.lon) as geolocation,
        e.image,
        t.name as trip_name,
        CONCAT(u.first_name, " ", u.last_name) as created_by,
        u.user_name,
        DATE_FORMAT(e.create_datetime, '%Y-%m-%d') as date
      FROM
        Experiences e
      INNER JOIN 
        Trips t on t.id = e.trip_id
      INNER JOIN 
        Users u on u.id = t.user_id 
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
      [title, description, lat, lon, originalTitle]
    );

    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
  }
);


>>>>>>> main
app.listen(PORT, (error) => {
  if (!error)
    console.log(
      `Server is Successfully Running, and App is listening on port ` + PORT,
    );
  else console.log("Error occurred, server can't start", error);
});
