-- Database Schema DDL

-- Users table
CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    user_name VARCHAR(255)
);

-- Experiences table
CREATE TABLE Experiences (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255),
    create_datetime TIMESTAMP,
    description TEXT,
    lat FLOAT,
    lon FLOAT,
    image VARCHAR(255)
);

-- Trips table
CREATE TABLE Trips (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    date_from DATE,
    date_to DATE,
    user_id INTEGER,
    FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE
);

-- ExperienceRatings table (junction table for many-to-many relationship)
CREATE TABLE ExperienceRatings (
    user_id INTEGER,
    experience_id INTEGER,
    rating INTEGER,
    trip_id INTEGER,
    PRIMARY KEY (user_id, experience_id),
    FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE,
    FOREIGN KEY (experience_id) REFERENCES Experiences(id) ON DELETE CASCADE,
    FOREIGN KEY (trip_id) REFERENCES Trips(id) ON DELETE SET NULL
);

-- Indexes for better query performance
CREATE INDEX idx_trips_user_id ON Trips(user_id);
CREATE INDEX idx_experience_ratings_user_id ON ExperienceRatings(user_id);
CREATE INDEX idx_experience_ratings_experience_id ON ExperienceRatings(experience_id);
CREATE INDEX idx_experience_ratings_trip_id ON ExperienceRatings(trip_id);