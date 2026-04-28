Input Validation API (Node.js + Express)

This project demonstrates how to implement input validation in a Node.js and Express.js application. It ensures data integrity and prevents invalid or malicious input from reaching the backend logic.

Features: 

- Validate user input (name, email, password)
- Middleware-based validation
- Structured error responses
- Prevent invalid requests from reaching controller
- REST API endpoint for user registration

  

Tech Stack:

- Node.js
- Express.js


Project Structure:

input-validation-demo/
│
├── middleware/
│ └── validateUser.js
├── routes/
│ └── authRoutes.js
├── controllers/
│ └── authController.js
├── app.js
└── package.json


