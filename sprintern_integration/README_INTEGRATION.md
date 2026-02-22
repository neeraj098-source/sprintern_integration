# Sprintern Integration Guide

This repository contains the integration configuration for the Sprintern Frontend and Backend repositories.

## 1. Step-by-Step Integration Explanation

We have integrated the frontend (Vite/React) and backend (Next.js) using a containerized architecture with **Docker Compose** and **Nginx**.

1.  **Frontend**: Containerized using a multi-stage Docker build.
    -   Stage 1: Builds the React application (static assets).
    -   Stage 2: Serves the static assets using a lightweight internal Nginx server.
    -   *Configuration*: `frontend/.env` defines `VITE_API_URL=/api` so the frontend knows to call the relative path.

2.  **Backend**: Containerized using a standard Node.js image.
    -   Runs the Next.js application in production mode.
    -   *Configuration*: `backend/.env` defines database connections and API keys.

3.  **Gateway (Reverse Proxy)**: A dedicated Nginx container.
    -   Listens on port `80`.
    -   Routes `/api` requests to the **Backend** container.
    -   Routes all other requests (`/`) to the **Frontend** container.
    -   **Benefit**: This solves CORS issues completely. The browser only sees one origin (http://localhost), so no cross-origin requests occur.

## 2. Architecture Diagram

```mermaid
graph TD
    User[User Browser]
    Gateway[Nginx Gateway :80]
    Frontend[Frontend Container :80]
    Backend[Backend Container :3000]
    DB[PostgreSQL DB :5432]

    User -- "http://localhost/" --> Gateway
    Gateway -- "/ (Static Assets)" --> Frontend
    Gateway -- "/api (API Requests)" --> Backend
    Backend -- "Queries" --> DB
```

## 3. Instructions to Run Locally

**Prerequisites**: Docker and Docker Compose installed.

1.  **Navigate to the integration directory**:
    ```bash
    cd sprintern_integration
    ```

2.  **Configure Environment Variables**:
    -   Open `sprintern_integration/.env` and fill in the placeholders (GOOGLE_CLIENT_ID, RAZORPAY keys, etc.).
    -   *Note*: `backend/.env` and `frontend/.env` have been pre-generated for you.

3.  **Start Services**:
    ```bash
    docker-compose up --build
    ```

4.  **Access the Application**:
    -   Open `http://localhost` in your browser.

## 4. Instructions to Deploy for Production

To deploy this architecture to a cloud provider (AWS EC2, DigitalOcean Droplet, etc.):

1.  **Provision a Server**: Ubuntu/Linux server with Docker installed.
2.  **Clone/Copy Files**: Copy this entire `sprintern_integration` folder to the server.
3.  **Update Environment**:
    -   Edit `.env` files with production values (real database URL, real API keys).
    -   Change `NEXT_PUBLIC_APP_URL` in `backend/.env` to your actual domain (e.g., `https://sprintern.com`).
4.  **Run with Detached Mode**:
    ```bash
    docker-compose up -d --build
    ```
5.  **SSL/HTTPS**:
    -   For production, you should put a Load Balancer (valid SSL) in front of port 80, OR allow the Nginx Gateway to handle SSL by mounting certificates and updating `nginx/nginx.conf` to listen on 443.

## 5. Important Notes on Source Code

**No source code files were modified** in the original repositories.
-   `frontend/src` remains untouched.
-   `backend/src` remains untouched.
-   All integration logic resides in the added `Dockerfile`s, `.env` files, and `nginx` configuration.

**Integration Warning**:
Since the frontend source code was clearly using hardcoded mock data (e.g., in `CourseCatalog.tsx`) and did not have `fetch` or `axios` calls wired up to environment variables, **the UI will continue to show mock data** until a developer modifies the frontend code to consume the API. This integration provides the *infrastructure* (pipes are connected), but the *faucet* (frontend logic) still needs to be turned on.
