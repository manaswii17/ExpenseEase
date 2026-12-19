# ExpenseEase – MERN Stack Expense Tracker

ExpenseEase is a personal expense tracking web application built using the MERN stack. It allows users to manage daily expenses, track spending, and view category-wise expense analytics through a simple dashboard.

## Features

- Add new expenses.
- View all recorded expenses.
- Edit existing expenses.
- Delete expenses.
- Categorize expenses into Food, Travel, Shopping, Bills, and Other.
- View total expenses, transaction count, and average expense.
- Visualize category-wise spending using a pie chart.
- Form validation to prevent invalid entries.
- Store expense records in MongoDB.
- Responsive dashboard interface.

## Application Screenshots

### Dashboard – Overview
![ExpenseEase Dashboard 1](screenshots/dashboard1.png)

### Dashboard – Transactions and Analytics
![ExpenseEase Dashboard 2](screenshots/dashboard2.png)

## Tech Stack

**Frontend**
- React.js
- Vite
- CSS
- Recharts

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

**Tools**
- Visual Studio Code
- Git and GitHub
- Thunder Client

## Project Structure

```text
ExpenseEase/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── server.js
│   └── .env
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/manaswii17/ExpenseEase.git
cd ExpenseEase
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Add your own MongoDB connection string. Never upload your actual `.env` file.

Start the backend:

```bash
node server.js
```

### 3. Set up the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## API Endpoints

Base URL: `http://localhost:5000/api/expenses`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all expenses |
| POST | `/` | Add a new expense |
| PUT | `/:id` | Update an expense |
| DELETE | `/:id` | Delete an expense |

## Validation

The application validates expense inputs to ensure:
- Expense title is not empty.
- Amount is a valid positive number.
- Category is selected.
- Date is provided.

## Future Improvements

- User authentication.
- Monthly and yearly spending reports.
- Expense filtering and search.
- Export expense reports.

## Author

**Manaswi Katkar**

GitHub: [@manaswii17](https://github.com/manaswii17)

---

Built as a MERN stack project to practice full-stack web development, REST API integration, database operations, and data visualization.