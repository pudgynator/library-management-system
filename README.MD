# Library Management System

A fullstack web application designed to automate library catalog management, book borrowing, and user administration.


## Key Features
- **MVC Architecture:** Clear separation of application logic, routes, views, and database operations.
- **Relational Database Integration:** Full integration with MySQL using relational database principles and SQL queries.
- **Authentication & Authorization:** Session-based user authentication with role-based access control (`admin` and `user` roles).
- **Book Management System:** Functionality to create, edit, delete, and display books.
- **Book Borrowing System:** Users can borrow and return books, while unavailable books are automatically hidden from the catalog.
- **Advanced Search & Filtering:** Ability to search books by:
  - Book title
  - Author full name
- **Dynamic Data Rendering:** Displays detailed book information using SQL joins between books, authors, and genres tables.
- **Reusable Template Architecture:** EJS partials/components used to maintain consistent layouts across all pages.
- **Responsive User Interface:** Clean and structured UI built with CSS3.

## Tech Stack

### Backend
- Node.js
- Express.js

### Database
- MySQL
- mysql2 

### Frontend
- EJS
- CSS3

### Additional Tools
- express-session
- bcrypt
- dotenv

## Project Structure

```text
library_project/
├── controllers/              # Application logic
│   ├── authorsController.js
│   ├── authController.js
│   ├── booksController.js
│   ├── logoutController.js
│   ├── registerController.js
│   ├── genresController.js
│   └── usersController.js   
├── middleware/               # Custom middleware
│   ├── authMiddleware.js
│   └── adminMiddleware.js         
├── node_modules/             # Node.js dependencies
├── public/                   # Static assets
│   ├── photos/          
│   └── styles.css    
├── routes/              
├── authRouter.js             # Route definitions
│   ├── authorsRouter.js
│   ├── booksRouter.js
│   ├── genresRouter.js
│   ├── logoutRouter.js
│   ├── registerRouter.js
│   ├── index.js         
│   └── usersRouter.js
├── views/                # EJS page templates
│   ├── partials/        
│   │   ├── head.ejs
│   │   ├── header.ejs    
│   │   └── footer.ejs    
│   ├── authors-details.ejs
│   ├── authors.ejs
│   ├── books.ejs
│   ├── genres.ejs
│   ├── login.ejs
│   ├── mybooks.ejs
│   ├── register.ejs
│   └── 404.ejs        
├── .env                  # Environment configurations
├── .gitignore           
├── app.js                
├── db.js                 
├── package-lock.json     
├── package.json          
└── README.md   
```

### Installation and Setup Guide

## 1. Prerequisites
Make sure the following software is installed:
- Node.js (v18 or higher)
- MySQL Server
- npm

## 2. Database Initialization
Create a new MySQL database:
1. Open your **MySQL client** .
2. Create a new schema named `library_bd` by executing:
   ```sql
   CREATE DATABASE library_bd;


Run your SQL script to create and populate the following tables:

- authors  
- genres  
- books  
- users  

Make sure your MySQL server is running before executing the script.

---
## 3. Cloning the Repository

To get a local copy of the project, clone it from GitHub using the following command:

```bash
git clone https://github.com/pudgynator/library-management-system.git
```
## 4. Installing Project Dependencies

Navigate to the root directory of the project using your terminal and install all required Node.js modules listed in `package.json`:

```bash
npm install
```

## 5. Environment Variables
Create a new file named .env in the root directory

Add the following configuration and update the values according to your MySQL setup:

# Server Configuration
PORT=your_Port

# Database Settings
DB_HOST=your_host
DB_USER=your_user
DB_PASSWORD=your_mysql_password_here
DB_NAME=library_db

## 6. Running the Application

# Development Mode
```bash
npm run dev
```
# Production Mode
```bash
npm start
```

## 7. Accessing the Application

Open your browser and go to:
http://localhost:your_port/books

