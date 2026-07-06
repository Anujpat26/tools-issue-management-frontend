# Tools Issue Management - Frontend

Next.js frontend for the Tools Issue Management System.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy environment file:
   ```bash
   cp .env.example .env.local
   ```

3. Ensure `NEXT_PUBLIC_API_URL` points to the backend (default: `http://localhost:5000`).

4. Start the dev server:
   ```bash
   npm run dev
   ```

App runs at `http://localhost:3000`

## Pages

- `/` - Home
- `/register` - Mechanic registration
- `/login` - Mechanic login
- `/mechanic` - Mechanic panel (inventory, issue, return)
- `/admin/login` - Admin login
- `/admin` - Admin panel (add tools, inventory, issue register)
