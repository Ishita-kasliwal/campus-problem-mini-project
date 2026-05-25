CREATE database campus_problem_reporting;

use campus_problem_reporting;

CREATE TABLE complaints(
id INT AUTO_INCREMENT PRIMARY KEY,
problem_type VARCHAR(100),
area VARCHAR(100),
description TEXT
);




CREATE TABLE users(
id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(50),
password VARCHAR(50)
);

INSERT INTO users(username,password)
VALUES("ishita","1234"),
("avadhi","1111"),
("jeshika","2222"),
("aaditya","3333"),
("anubhav","4444");

DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS complaints;

CREATE TABLE users(
id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(50),
password VARCHAR(50)
);

CREATE TABLE complaints(
id INT AUTO_INCREMENT PRIMARY KEY,
problem_type VARCHAR(100),
area VARCHAR(100),
description TEXT
);

INSERT INTO users(username,password)
VALUES
("ishita","1234"),
("avadhi","1111"),
("jeshika","2222"),
("aaditya","3333"),
("anubhav","4444");


select version();
