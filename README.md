# Employee Management API

A RESTful Employee Management API built using **Node.js, Express.js, PostgreSQL, and Prisma ORM**. This project provides APIs to manage employees and departments, with additional features such as pagination, searching, filtering, and sorting.

## Features

### Employee Management
- Create a new employee.
- Retrieve all employees.
- Retrieve an employee by ID.
- Update employee details.
- Delete an employee.
- Fetch employees by department.

### Department Management
- Create a department.
- Retrieve all departments.
- Retrieve a department by ID.
- Update department details.
- Delete a department.

### Additional Features
- Pagination with page and limit.
- Search employees by name or email.
- Filter employees by department.
- Sort employees by salary in ascending or descending order.
- Input validation and error handling.
- PostgreSQL database integration using Prisma ORM.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma ORM
- **Testing:** Thunder Client
- **Version Control:** Git and GitHub

## Project Structure

```text
EmployeeManagementAPI/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── test-db.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── prisma.config.ts
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone git@github.com:Monika-Pandey367/EmployeeManagementAPI.git
```

### 2. Navigate to the project directory

```bash
cd EmployeeManagementAPI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root and configure:

```env
DATABASE_URL="your_database_connection_string"
DIRECT_URL="your_direct_database_connection_string"
```

Use your own PostgreSQL connection details. Never commit your actual `.env` file.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Apply database migrations

```bash
npx prisma migrate deploy
```

### 7. Start the application

```bash
node src/app.js
```

## API Endpoints

### Employee APIs

| Method | Endpoint | Description |
| POST | `/employees` | Create employee |
| GET | `/employees` | Get all employees |
| GET | `/employees/:id` | Get employee by ID |
| PUT | `/employees/:id` | Update employee |
| DELETE | `/employees/:id` | Delete employee |

### Department APIs

| Method | Endpoint | Description |
| POST | `/departments` | Create department |
| GET | `/departments` | Get all departments |
| GET | `/departments/:id` | Get department by ID |
| PUT | `/departments/:id` | Update department |
| DELETE | `/departments/:id` | Delete department |
| GET | `/departments/:id/employees` | Get employees by department |

## Query Parameters

The employee listing endpoint supports:

| Parameter | Description | Example |
| `page`    | Page number | `page=1` |
| `limit`   | Records per page | `limit=10` |
| `search`  | Search by name or email | `search=Rahul` |
| `departmentId` | Filter by department | `departmentId=1` |
| `sortBy`  | Sort field | `sortBy=salary` |
| `order`   | Sort direction | `order=asc` or `order=desc` |

Example:

```http
GET /employees?search=Rahul&departmentId=1&sortBy=salary&order=desc&page=1&limit=10
```

## Database Models

### Employee
- id
- name
- email (unique)
- phone
- departmentId
- joiningDate
- salary
- createdAt

### Department
- id
- name
- description
- createdAt

Employees are associated with departments through a relational mapping.

## Testing

API endpoints were tested using Thunder Client in Visual Studio Code.

## Author

**Monika Pandey**

GitHub: [Monika-Pandey367](https://github.com/Monika-Pandey367)

Project Repository: [EmployeeManagementAPI](https://github.com/Monika-Pandey367/EmployeeManagementAPI)