# Crowd-Sourced-Travel-App
CS 467 Capstone Project

# Overview
The Crowd-Sourced Travel App is a user-driven platform for creating, discovering, and organizing place-based experiences such as events, locations, and personal discoveries. The goal of the project is to support more authentic exploration by highlighting experiences shared directly by users rather than relying on traditional, popularity-driven travel platforms. 
<br><br>
This project is developed as a student-managed capstone for CS 467, with an emphasis on database design, search functionality, and modular frontend components.

# Features
* User registration and authentication via Auth0
* Create, view, update, and delete experiences
* Search experiences by keyword and location
* Rate experiences created by other users (1-5 stars)
* Create and manage user-named trips
* Add experiences to trips
* Upload images for experiences
* View experiences in list and detail formats

# Tech Stack
* Frontend: React 
* Backend: Node.js with Express 
* Database: Cloud SQL (MySQL 8.4)
* Authentificatio: Auth0
* File Storage: Google Cloud Storage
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

Place the key.json service account file in the /backend folder (do not commit this file — it is gitignored). Obtain this file from the project owner. <br>
Set environment variables by copying and pasting the following block into your terminal: <br>

```
export DB_USER=travel-app-user
export DB_PASSWORD=your_password
export DB_NAME=travel-app-db
export REACT_APP_AUTH0_DOMAIN=your_auth0_domain
export MACHINE_APP_AUTH0_CLIENT_ID=your_client_id
export MACHINE_APP_AUTH0_CLIENT_SECRET=your_client_secret
export GOOGLE_APPLICATION_CREDENTIALS=./key.json
```
Then start the server: <br>
```node app.js```
Runs on ```http://localhost:3001``` <br>

# Deployment <br>
Environment variables for deployment are read from backend.yaml <br>

```
env_variables:
  DB_USER: travel-app-user
  DB_PASSWORD: your_password
  DB_NAME: travel-app-db
  REACT_APP_AUTH0_DOMAIN: your_auth0_domain
  MACHINE_APP_AUTH0_CLIENT_ID: your_client_id
  MACHINE_APP_AUTH0_CLIENT_SECRET: your_client_secret
```

# API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Server health check |
| GET | `/test-db` | Database connection test |
| GET | `/experiences` | Returns 10 most recent experiences |
| GET | `/experiences/search?query=` | Search by keyword, location, or trip name |
| PUT | `/experiences` | Edit an existing experience |
| POST | `/create-account` | Register a new user via Auth0 and database |
| POST | `/create-experience` | Create a new experience |
| POST | `/upload` | Upload an image to Google Cloud Storage |
| POST | `/rate-experience/:experience_id/:user_id/:rating` | Submit or update a rating (1–5) |
| GET | `/get-user-id/:sub` | Get internal user ID by Auth0 sub |

# How to Use the App
1. Create an Account

    Navigate to the app and click Create Account <br>
    Enter your first name, last name, email, and password <br>
    You will be logged in automatically via Auth0 <br>

2. Log In

    Enter your email and password on the login page <br>
    Authentication is handled by Auth0 <br>

3. Create a Trip

    From the homepage, click Add a new trip <br>
    Enter a trip name and travel dates <br>
    Trips are required before adding experiences <br>

4. Create an Experience

    Click Add a new experience from the homepage <br>
    Fill in the title, description, location (lat/lon), and optionally upload an image <br>
    Select which trip to attach it to <br>
    Click submit to save <br>

5. Search for Experiences

    Use the search bar on the homepage to search by keyword, description, location, or trip name <br>
    Results update as you type <br>
    Click any result to view the full experience <br>

6. Rate an Experience

    Click on any experience from the feed <br>
    Select a star rating (1–5) <br>
    Your rating will be averaged with other users' ratings <br>

7. Edit an Experience

    Navigate to an experience you created <br>
    Click Edit to update the title, description, or location <br>

# Database Schema
The app uses a relational MySQL database with the following tables:

Users — stores user accounts linked to Auth0 <br>
Trips — user-created trips that group experiences <br>
Experiences — individual place-based experiences with title, description, location, image, and datetime <br>
ExperienceRatings — junction table storing per-user ratings (1–5) for each experience <br> 

# Project Status
Active development. Currently implemented: user authentication via Auth0, homepage experience feed, keyword and location search, experience creation and editing, image upload to Google Cloud <br>  Storage, experience ratings, and backend REST API. <br>
Known Limitations <br>

key.json must be obtained from the project owner and placed manually in /backend — it is gitignored and cannot be committed <br>
Cloud SQL instance must be active and unsuspended for database features to work <br>
Location search is currently lat/lon string matching; radius-based search planned for a future update <br>
