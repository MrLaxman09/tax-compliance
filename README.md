# GST Tax & Compliance Platform

MERN application for handling GST, ITR, and TDS document uploads with client and admin workflows.

## Stack

- `client`: React, Vite, Tailwind CSS v3, React Router DOM, Axios
- `server`: Node.js, Express, MongoDB, Mongoose, JWT, Multer

## Features

- Client registration and login with JWT authentication
- Protected client and admin dashboards
- Upload PDF, JPG, JPEG, and PNG documents up to 10MB
- Client document tracking with `Pending`, `In Process`, and `Filed` statuses
- Admin user list, document list, and status update flow
- Files stored in `server/uploads`

## Folder structure

```text
Tax-Compliance/
|-- client/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- context/
|   |   |-- hooks/
|   |   `-- pages/
|   |-- .env.example
|   `-- package.json
|-- server/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- uploads/
|   |-- .env.example
|   `-- package.json
`-- README.md
```

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users` admin only
- `POST /api/docs/upload`
- `GET /api/docs` client documents
- `GET /api/docs/all` admin documents
- `PUT /api/docs/:id` admin updates status and notes
- `DELETE /api/docs/:id` owner or admin deletes a document

Legacy aliases from the earlier scaffold are still accepted for the document routes.

## Setup

1. Configure the backend environment.

```powershell
cd server
Copy-Item .env.example .env
```

Update `server/.env` with:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=replace-with-a-strong-secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

2. Configure the frontend environment.

```powershell
cd ..\client
Copy-Item .env.example .env
```

Update `client/.env` if the API is not running on `http://localhost:5000/api`.

3. Install backend dependencies and start the API.

```powershell
cd ..\server
npm install
npm run dev
```

4. Install frontend dependencies and start the web app.

```powershell
cd ..\client
npm install
npm run dev
```

5. Open the Vite URL shown in the terminal. Default is `http://localhost:5173`.

## Roles

- `client`: can register, login, upload documents, view documents, and delete their own uploads
- `admin`: can login, view all users, view all documents, update document status, and add notes

## Optional seeding

`npm run seed` exists in `server`, but it deletes existing users and documents before inserting demo accounts. Use it only against a disposable development database.

## Verification completed

- Frontend lint passes with `npm run lint`
- Frontend production build passes with `npm run build`
- Backend JavaScript files pass `node --check`
