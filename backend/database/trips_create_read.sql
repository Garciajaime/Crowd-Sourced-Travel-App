-- creating a trip
-- table includes id(serial), should auto_increment
INSERT INTO Trips(name, date_from, date_to, user_id)
VALUES(?, ?, ?, ?);


-- reading the trips that a user has (using the specific user_id)
SELECT * 
FROM Trips 
WHERE user_id = ?; 