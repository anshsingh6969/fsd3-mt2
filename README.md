# Campus Lost and Found Portal (MT2 Practical)

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application where college students can report lost or found items on campus, browse and filter reported items, view item details, update claim/return statuses, and delete reports.

---

## Features

- **Dashboard**: Live statistics fetched from MongoDB (`Total Item Reports`, `Total Lost Items`, `Total Found Items`, `Total Open Reports`, `Total Returned Items`) plus recent reports.
- **Report Item**: Validated form to submit Lost or Found items with category, location, date, student details, and automatic initial status `Open`.
- **Browse Items**: Search by item name, filter by report type (`Lost` / `Found`) and category, view item cards, and delete reports with confirmation.
- **Item Details**: Full item and reporter details with status management (`Open`, `Claimed`, `Returned`) via `PUT /api/items/:id` and report deletion via `DELETE /api/items/:id`.

---

## Technologies Used

- **Frontend**: React.js, Vite, React Router DOM, JavaScript (JSX), CSS, Fetch API
- **Backend**: Node.js, Express.js, Mongoose, dotenv, cors
- **Database**: MongoDB (`CampusLostFoundDB` database, `items` collection)

---

## Folder Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── BrowseItems.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ItemDetails.jsx
│   │   │   └── ReportItem.jsx
│   │   ├── services/
│   │   │   ├── dashboard.service.js
│   │   │   └── item.service.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── dashboard.controller.js
│   │   └── item.controller.js
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   ├── dashboard.routes.js
│   │   └── item.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── README.md
```

---

## Prerequisites

- **Node.js** (v18 or higher recommended) and **npm**
- **MongoDB** (Local MongoDB Community Server or MongoDB Atlas cluster)

---

## MongoDB Configuration

The backend connects to MongoDB using Mongoose and uses the database name **`CampusLostFoundDB`** and collection **`items`**.

- **Local MongoDB URI**: `mongodb://127.0.0.1:27017/CampusLostFoundDB`
- **MongoDB Atlas URI**: `mongodb+srv://<username>:<password>@<cluster-url>/CampusLostFoundDB?retryWrites=true&w=majority`

> Never commit your `.env` file or database credentials to GitHub.

---

## Installation & Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env` based on `backend/.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/CampusLostFoundDB
CLIENT_URL=http://localhost:5173
```

Start the backend server (Terminal 1):

```bash
cd backend
npm start
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env` based on `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Update your student Name and Roll Number in `frontend/src/components/Footer.jsx` (`STUDENT_INFO`).

Start the frontend development server (Terminal 2):

```bash
cd frontend
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

---

## REST API Endpoints

| Method | Endpoint | Purpose |
| ------ | -------- | ------- |
| `POST` | `/api/items` | Create a new lost or found item report |
| `GET` | `/api/items` | Get all item reports (supports `search`, `reportType`, `category` query params) |
| `GET` | `/api/items/:id` | Get a single item report by ID |
| `PUT` | `/api/items/:id` | Update item details or status (`Open`, `Claimed`, `Returned`) |
| `DELETE` | `/api/items/:id` | Delete an item report |
| `GET` | `/api/dashboard` | Get dashboard statistics (`totalReports`, `totalLost`, `totalFound`, `totalOpen`, `totalReturned`) |

---

## Render Deployment Instructions

Deploy the **Backend** and **Frontend** as two separate services on Render:

### 1. Deploy Backend (Web Service)

1. Push this repository to GitHub (ensure `.env` and `node_modules` are ignored).
2. On Render, click **New +** -> **Web Service** and connect your GitHub repository.
3. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `CLIENT_URL`: Your deployed frontend Render URL (e.g., `https://your-frontend.onrender.com`)
5. Deploy and copy your backend URL (e.g., `https://your-backend.onrender.com`).

### 2. Deploy Frontend (Static Site)

1. On Render, click **New +** -> **Static Site** and connect the same GitHub repository.
2. Configure:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
3. Add Environment Variable:
   - `VITE_API_URL`: `https://your-backend.onrender.com/api`
4. Under **Redirects/Rewrites**, add a rewrite rule so client-side React Router routes work on refresh:
   - **Source**: `/*`
   - **Destination**: `/index.html`
   - **Action**: `Rewrite`
#### Deployement links
frontend-https://fsd3-mt2-frontend-avpg.onrender.com
backend-https://fsd3-mt2-1-wmt8.onrender.com
