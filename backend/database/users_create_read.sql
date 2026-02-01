-- MySQL syntax: https://www.w3schools.com/mysql/mysql_sql.asp

-- creating a new user account
-- users table does include id = serial, should auto-increment. 
INSERT INTO Users (first_name, last_name, user_name)
VALUES (?, ?, ?);

-- reading - checking if a user already exists in database via the user's username. 
SELECT * 
FROM Users
WHERE user_name = ?; 