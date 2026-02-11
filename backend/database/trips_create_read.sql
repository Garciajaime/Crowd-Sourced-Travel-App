-- Testable Queries for Trips 
-- creating a trip
-- table includes id(serial), should auto_increment
INSERT INTO Trips(name, date_from, date_to, user_id)
VALUES('Paris Trip', '2025-06-01', '2025-06-10', 
(SELECT id FROM Users WHERE user_name = 'marybrown1'))
;

-- reading all of the trips that a specific user has (using the specific user_id)
SELECT 
    t.name, 
    t.date_from, 
    t.date_to, 
    CONCAT(u.first_name, ' ', u.last_name) AS created_by
FROM 
    Trips t
INNER JOIN 
    Users u ON u.id = t.user_id
WHERE 
    u.user_name = 'marybrown1'
ORDER BY 
    t.date_from; 

-- reading a single trip by name 
SELECT 
    t.name, 
    t.date_from, 
    t.date_to 
FROM 
    Trips t
INNER JOIN 
    Users u ON u.id = t.user_id
WHERE 
    t.name = 'Paris Trip'; 
