# SchoolManagement

## A simple school management API where you can add schools and get them sorted by distance from your location.

A Node.js API made with Express and MySQL to store school details and return schools based on proximity. This project was made to learn clean MVC structure and basic backend development. It has these features:

- Add a new school.

- List schools sorted by distance.

- Input validation for request data.

- MySQL database for storage.

- Simple MVC-style folder structure.

Credits: built for learning and practice.

## How to run locally

1. Clone the repository

```bash
git clone <your-repo-url>
cd SchoolManagement
```

2. Install the dependencies

```bash
npm install
```

3. Set up your `.env` file

```bash
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_PORT=3306
```

The app reads the database settings from `.env`. The bootstrap script uses those values to create the database and table.

Run this once before starting the server:

```bash
npm run db:init
```

4. Run the server

```bash
npm start
```

## Requirements

A decent version of Node.js and MySQL.

You also need MySQL running locally before you run the bootstrap script.
