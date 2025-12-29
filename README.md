------People Management REST API (Node.js + MongoDB)-------

This project is a RESTful Web Service built using Node.js and MongoDB.
It manages a list of people and supports creating, viewing, editing, and deleting records using CRUD operations.

                ------Features-----

1: Display list of people in a table format

2: Create a new person using a form

3: Edit existing person details using ID

4: Delete a person using ID

5: REST-style routing using Express.js

6: Data stored and managed using MongoDB

                -----Tech Stack-----

Backend: Node.js

Framework: Express.js

Database: MongoDB

ODM: Mongoose

Template Engine: EJS

Language: JavaScript

              ------Person Collection Fields------

1: Name  
2: Age  
3: Gender  
4: Mobile Number

              ------REST Endpoints------

1: GET /person  
 Displays a table with a list of people

2: POST /person  
 Displays a form to create a single person and saves data to MongoDB

3: PUT /person/{id}  
 Displays a form to edit and update a person using ID

4: DELETE /person/{id}  
 Deletes a person with the specified ID

        -----Run the Project Locally-----

1: Install dependencies  
=> npm install

2: Start MongoDB server  
=> mongod

3: Start Node server  
=> node app.js

4: Open in browser  
=> http://localhost:3000/person

               -----Important Note-----

1: HTML forms support GET and POST methods only  
2: PUT and DELETE operations are handled logically using POST routes  
3: This is a standard and accepted practice in Express applications

               -----Future Enhancements-----

1: Convert to API-only (JSON response)

2: Connect with Angular frontend

3: Add validation and error handling

4: Add delete confirmation page

                  -----Author-----

H Md Hasan Nawaz  
People Management REST API – Node.js & MongoDB Assignment
