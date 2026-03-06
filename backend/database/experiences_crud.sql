-- create an experience
INSERT INTO Experiences (title, create_datetime, description, lat, lon, image, trip_id)
VALUES ('Louvre Museum', '2025-09-02 11:45:00', 'Went to the Louvre.', 48.860, 2.337, '...', (SELECT id FROM Trips WHERE name = 'Paris'))
;

-- read a single experience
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
	title = 'Louvre Museum'
;

-- read all experiences (for the home page feed)
WITH ratings as (
	SELECT 
		experience_id,
		AVG(rating) as avg_rating
	FROM 
		ExperienceRatings
	GROUP BY
		experience_id
)
SELECT 
	e.title,
	e.description,
	CONCAT(e.lat, ", ", e.lon) as geolocation,
	e.image,
	t.name as trip_name,
	CONCAT(u.first_name, " ", u.last_name) as created_by,
	u.user_name,
    DATE_FORMAT(e.create_datetime, '%Y-%m-%d') as date,
    r.avg_rating
FROM
	Experiences e
INNER JOIN 
	Trips t on t.id = e.trip_id
INNER JOIN 
	Users u on u.id = t.user_id 
INNER JOIN 
	ratings r on r.experience_id = e.id
ORDER BY
	-- so feed is in reverse chronological order
	e.create_datetime DESC

-- update an experience
-- users can change title, description, location, and image
-- users would have to delete and create a new experience to change created time or the associated trip
UPDATE Experiences
SET title = 'The Louvre Museum',
	description = 'Went to the Louvre. Saw the Mona Lisa.',
 	lat = 48.860,
 	lon = 2.337,
 	image = '...image...'
 WHERE
	id = (SELECT id FROM Experiences WHERE title = 'Louvre Museum')
;

-- delete an experience
DELETE FROM Experiences
WHERE
	id = (SELECT id FROM Experiences WHERE title = 'The Louvre Museum')
;
