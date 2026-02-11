-- Testable Queries for Users 
-- create a user
INSERT INTO Users (first_name, last_name, user_name)
VALUES ('Mary', 'Brown', 'marybrown1');

-- reading a single user - checking if a user already exists in database via the user's username. 
SELECT 
    first_name, 
    last_name, 
    user_name
FROM 
    Users
WHERE 
    user_name = 'marybrown1'; 

-- reading all users 
SELECT 
    first_name, 
    last_name, 
    user_name   
FROM 
    Users; 