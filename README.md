# Crowd-Sourced-Travel-App
CS 467 Capstone Project

# Overview
The Crowd-Sourced Travel App is a user-driven platform for creating, discovering, and organizing place-based experiences such as events, locations, and personal discoveries. The goal of the project is to support more authentic exploration by highlighting experiences shared directly by users rather than relying on traditional, popularity-driven travel platforms. 
<br><br>
This project is developed as a student-managed capstone for CS 467, with an emphasis on database design, search functionality, and modular frontend components.

# Features
* User registration and authentication
* Create, view, update, and delete experiences
* Search experiences by keyword and location
* Rate experiences created by other users
* Create and manage user-named trips
* Add experiences to trips
* View experiences in list and detail formats

# Tech Stack
* Frontend: React 
* Backend: Node.js with Express 
* Database: Cloud SQL (MySQL) 
* Cloud Platform: Google Cloud Platform (GCP) 
* Version Control: Git and GitHub 

# Repository Structure
```
/frontend        # React components and UI logic <br>
/backend         # Server and API logic (future) <br>
database         # SQL schema and scripts <br>
/docs            # Project documentation
```
  
# Setup Instructions 
1. Clone the repository: <br> 
```git clone <https://github.com/Garciajaime/Crowd-Sourced-Travel-App.git>``` <br>
```cd Crowd-Sourced-Travel-App``` <br> 

2. Frontend <br> 
```cd frontend``` <br>
```npm install``` <br>
```npm start``` <br>

Runs on ```http://localhost:3000``` <br>

3. Backend <br> 
```cd backend``` <br>
```npm install``` <br>

Set environment variables: <br>

```DB_USER=your_db_user``` <br>
```DB_PASSWORD=your_db_password``` <br>
```DB_NAME=your_db_name``` <br>

Authenticate with Google Cloud: <br>

```gcloud auth application-default login``` <br>

Then start the server: <br>

```node app.js``` <br>

Runs on ```http://localhost:3001``` <br>

# Deployment <br>
Environment variables for deployment are read from backend.yaml <br>

```
env_variables: 
DB_USER: travel-app-user 
DB_PASSWORD: your_password 
DB_NAME: travel-app-db
```
# API Endpoints <br>

# API Endpoints <br>

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Server health check |
| GET | `/test-db` | Database connection test |
| GET | `/experiences` | Returns 10 most recent experiences |
