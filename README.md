# JP Task Manager

A simple task management application built with JavaScript that demonstrates DOM manipulation, Local Storage persistence, and CRUD operations using Fetch API and JSON Server.

---

## Features

* Create tasks
* Read tasks
* Edit tasks
* Delete tasks
* Dynamic DOM manipulation
* Local Storage persistence
* Fetch API integration
* CRUD operations with JSON Server
* Input validation
* Error handling

---

## Technologies

* HTML5
* CSS3
* JavaScript (ES6+)
* Local Storage
* Fetch API
* JSON Server v0.17.4

---

## Project Structure

```text
user-story-M3S4
│
├── index.html
├── styles.css
├── apps.js
├── db.json
└── README.md
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/JPCanas-dev/user-story-M3S4
```

### 2. Enter the project folder

```bash
cd user-story-M3S4
```

---

## Install JSON Server

This project was developed using **JSON Server v0.17.4**.

Install the required version:

```bash
npm install -g json-server@0.17.4
```

Verify the installation:

```bash
json-server --version
```

Expected output:

```bash
0.17.4
```

---

## Why JSON Server v0.17.4?

This project uses **JSON Server v0.17.4** because newer versions (such as 1.0.0-beta) automatically generate string-based IDs and may behave differently when working with custom IDs in CRUD operations.

Using version **0.17.4** provides more predictable behavior during development and testing, making it easier to demonstrate Create, Read, Update, and Delete operations.

---

## Start JSON Server

Run the following command inside the project folder:

```bash
json-server --watch db.json --port 3000
```

The API will be available at:

```text
http://localhost:3000/tasks
```

---

## Open the Application

Open the project using:

* Live Server (recommended)
* Any local development server

Or simply open:

```text
index.html
```

in your browser.

---

## API Endpoints

The application uses the following HTTP methods to interact with the API:

#### GET

Retrieves all tasks stored on the server.

```text
/tasks
```

#### POST

Creates a new task and stores it on the server.

```text
/tasks
```

#### PUT

Updates an existing task using its ID.

```text
/tasks/:id
```

#### DELETE

Removes a task from the server using its ID.

```text
/tasks/:id
```

## Local Storage

The application stores tasks in the browser using Local Storage to preserve data between sessions.

Storage key:

```javascript
tasks
```

---

## Learning Objectives

This project demonstrates:

* Variables using `let` and `const`
* Arrays and objects
* DOM manipulation
* Event handling
* Local Storage
* Fetch API
* Async/Await
* CRUD operations
* Error handling
* Input validation

---

## Author

**Juan Cañas**

RIWI CODER - Software Development Training
