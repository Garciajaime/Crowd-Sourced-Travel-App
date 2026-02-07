-- Database Schema DDL

-- Users table
CREATE TABLE Users (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    user_name VARCHAR(255) NOT NULL UNIQUE
);

-- Trips table
CREATE TABLE Trips (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    date_from DATE NOT NULL,
    date_to DATE NOT NULL,
    user_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE
);

-- Experiences table
CREATE TABLE Experiences (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    create_datetime DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    description TEXT,
    lat FLOAT NOT NULL,
    lon FLOAT NOT NULL,
    image VARCHAR(255),
    trip_id INT NOT NULL,
    FOREIGN KEY (trip_id) REFERENCES Trips(id) ON DELETE CASCADE
);

-- ExperienceRatings table (junction table for many-to-many relationship)
CREATE TABLE ExperienceRatings (
    user_id INT NOT NULL,
    experience_id INT NOT NULL,
    rating INT NOT NULL,
    PRIMARY KEY (user_id, experience_id),
    FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE,
    FOREIGN KEY (experience_id) REFERENCES Experiences(id) ON DELETE CASCADE,
    CONSTRAINT chk_rating CHECK (rating >= 1 AND rating <= 5)
);

-- Indexes for better query performance
CREATE INDEX idx_trips_user_id ON Trips(user_id);
CREATE INDEX idx_experiences_trip_id ON Experiences(trip_id);
CREATE INDEX idx_experience_ratings_user_id ON ExperienceRatings(user_id);
CREATE INDEX idx_experience_ratings_experience_id ON ExperienceRatings(experience_id);