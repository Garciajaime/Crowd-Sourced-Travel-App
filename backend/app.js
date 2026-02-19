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
import express from 'express';

const app = express();
const PORT = 3001;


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
app.get('/', (req, res)=>{
    res.status(200);
    res.send("Welcome to root URL of Server");
});

app.listen(PORT, (error) =>{
    if(!error)
        console.log(`Server is Successfully Running, and App is listening on port `+ PORT);
    else 
        console.log("Error occurred, server can't start", error);
    }
);