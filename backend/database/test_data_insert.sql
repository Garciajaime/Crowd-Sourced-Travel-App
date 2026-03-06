SET FOREIGN_KEY_CHECKS = 0;
SET AUTOCOMMIT = 0;

TRUNCATE TABLE Users;
TRUNCATE TABLE Trips;
TRUNCATE TABLE Experiences;
TRUNCATE TABLE ExperienceRatings;

INSERT INTO Users (first_name, last_name, user_name)
VALUES ('Phil', 'White', 'pmwhite'),
('Modio', 'Thiam', 'mthiam'),
('Debbie', 'Nguyen', 'dnguyen'),
('Abraham', 'Garcia', 'agarcia')
;

INSERT INTO Trips (name, date_from, date_to, user_id)
VALUES ('Paris', '2025-09-01', '2025-09-10', (SELECT id FROM Users WHERE first_name = 'Phil')),
('Berlin', '2025-05-20', '2025-05-31', (SELECT id FROM Users WHERE first_name = 'Phil')),
('London', '2025-04-15', '2025-04-30', (SELECT id FROM Users WHERE first_name = 'Modio')),
('Vienna', '2025-06-10', '2025-06-24', (SELECT id FROM Users WHERE first_name = 'Abraham'))
;

INSERT INTO Experiences (title, create_datetime, description, lat, lon, image, trip_id)
VALUES ('Visit Eiffel Tower', '2025-09-02 08:30:00', 'Went to the Eiffel Tower.', 48.858, 2.294, '...', (SELECT id FROM Trips WHERE name = 'Paris')),
('Eat a bageutte', '2025-09-02 10:45:00', 'Ate a baguette.', 48.868, 2.244, '...', (SELECT id FROM Trips WHERE name = 'Paris')),
('Berlin Wall Memorial', '2025-05-23 16:30:00', 'Went to the Berlin Wall Memorial.', 52.535, 13.391, '...', (SELECT id FROM Trips WHERE name = 'Berlin')),
('London Eye', '2025-04-16 09:00:00', 'Rode the London Eye.', 51.503, -0.119, '...', (SELECT id FROM Trips WHERE name = 'London')),
('Westminster Palace', '2025-04-18 17:15:00', 'Visited Westminster Palace.', 51.499, -0.124, '...', (SELECT id FROM Trips WHERE name = 'London')),
('Soho Square Gardens', '2025-04-19 12:30:00', 'Ate lunch in the park.', 51.515, -0.132, '...', (SELECT id FROM Trips WHERE name = 'London')),
('Schönbrunn Palace', '2025-06-20 11:00:00', 'Went to Schönbrunn Palace.', 48.185, 16.312, '...', (SELECT id FROM Trips WHERE name = 'Vienna'))
;

INSERT INTO ExperienceRatings (user_id, experience_id, rating)
VALUES ((SELECT id FROM Users WHERE first_name = 'Phil'), (SELECT id FROM Experiences WHERE title = 'Visit Eiffel Tower'), 3),
((SELECT id FROM Users WHERE first_name = 'Debbie'), (SELECT id FROM Experiences WHERE title = 'Visit Eiffel Tower'), 4),
((SELECT id FROM Users WHERE first_name = 'Abraham'), (SELECT id FROM Experiences WHERE title = 'Visit Eiffel Tower'), 5),
((SELECT id FROM Users WHERE first_name = 'Modio'), (SELECT id FROM Experiences WHERE title = 'Berlin Wall Memorial'), 5),
((SELECT id FROM Users WHERE first_name = 'Phil'), (SELECT id FROM Experiences WHERE title = 'Berlin Wall Memorial'), 4),
((SELECT id FROM Users WHERE first_name = 'Abraham'), (SELECT id FROM Experiences WHERE title = 'London Eye'), 2),
((SELECT id FROM Users WHERE first_name = 'Modio'), (SELECT id FROM Experiences WHERE title = 'London Eye'), 4),
((SELECT id FROM Users WHERE first_name = 'Phil'), (SELECT id FROM Experiences WHERE title = 'Eat a bageutte'), 5),
((SELECT id FROM Users WHERE first_name = 'Modio'), (SELECT id FROM Experiences WHERE title = 'Westminster Palace'), 3),
((SELECT id FROM Users WHERE first_name = 'Modio'), (SELECT id FROM Experiences WHERE title = 'Soho Square Gardens'), 1),
((SELECT id FROM Users WHERE first_name = 'Abraham'), (SELECT id FROM Experiences WHERE title = 'Schönbrunn Palace'), 2)
;

SET FOREIGN_KEY_CHECKS = 1;
COMMIT;