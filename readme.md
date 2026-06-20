#  Udemy Clone -- Full Stack Learning Platform

A full-stack Udemy-style learning management system built with Spring
Boot and React. This project simulates a real-world e-learning platform
where teachers can create courses and lessons, and students can enroll
and learn.

------------------------------------------------------------------------

## Tech Stack

### Frontend

-   React
-   Axios
-   React Router
-   Tailwind CSS

### Backend

-   Spring Boot
-   Spring Security (Principal-based authentication)
-   Spring Data JPA / Hibernate
-   RESTful APIs
-   Multipart File Upload

### Database

-   MySQL

------------------------------------------------------------------------

##  Architecture Overview

React Frontend ↓ (Axios / REST API) Spring Boot Backend ↓ (JPA /
Hibernate) MySQL Database

------------------------------------------------------------------------

##  Features

-   User authentication (Spring Security Principal-based login)
-   Role base access control(Site Owner ,Teacher ,Student)
-   Teacher course creation system
-   Course & lesson management
-   Student enrollment system
-   Category-based course organization
-   Course image upload support
-   View enrolled courses per user
-   Teacher dashboard for course management
-   Video streaming support

------------------------------------------------------------------------

##  Project Structure

Udemy-clone/ 
                       ├── backend/ → Spring Boot REST API 
                       ├── frontend/ → React UI


------------------------------------------------------------------------

##  How to Run This Project

## Prerequisites

- [Java JDK 25](https://jdk.java.net/25/)
- [MySQL](https://dev.mysql.com/downloads/mysql/)


### Backend Setup

 CREATE DATABASE  bootcamp16_udemy;

cd backend
./mvnw spring-boot:run   # Mac/Linux
mvnw.cmd spring-boot:run # Windows

Backend runs on: http://localhost:8080

------------------------------------------------------------------------

### Frontend Setup

cd frontend
node -v
(v24.16.0)
npm install
npm run dev

Frontend runs on: http://localhost:5173

------------------------------------------------------------------------

##  API Documentation

### Course APIs

GET /api/courses GET /api/courses/teacher
GET/api/courses/enrolled-courses

POST /api/courses 
Form Data: - title - description - fees -
category_name - image

POST /api/courses/enroll { "courseIds": \[1, 2, 3\] }

### Lesson APIs

GET /api/courses/{id}/lessons POST /api/courses/{id}/lessons

------------------------------------------------------------------------

##  Authentication Flow

User logs in → Spring Security validates → Principal injected → Username
used in backend logic
------------------------------------------------------------------------

##  Future Improvements

-   JWT authentication system
-   Rating & review system
-   Comments system
-   Advanced search & filtering
-   Mobile optimization
-   Cloud deployment
-   Payment integration
-   Admin analytics dashboard

------------------------------------------------------------------------

##  Author

Built by Hnaung Thet Htar Wai
 Full Stack Java + React Developer

------------------------------------------------------------------------

##  Project Goal

Demonstrates full-stack development, REST APIs, authentication, and
real-world system design.
