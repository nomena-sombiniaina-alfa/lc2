# LC2 — Fullstack Computer Management Dashboard

LC2 is a personal fullstack web development project built with **Django REST Framework, React, and TypeScript**.

The goal of this project was to practice building a complete web application around a practical use case, rather than developing yet another generic Todo App or basic CRUD tutorial.

The application provides a centralized dashboard for managing computers, tracking their activity, and managing commands through a REST API.

It consists of two main parts:

- **The Web Application:** The actual project, composed of a Django backend and a React frontend.
- **The Experimental Python Client:** A small prototype developed to test the interaction between the web application and an external program.

The primary focus is web development, application architecture, API design, authentication, database modeling, frontend state management, and component integration.

---

## Project Overview

LC2 provides an administrator-oriented interface for managing registered computers.

Through the dashboard, administrators can:

- Browse registered computers.
- Inspect computer information and activity status.
- Create commands associated with a computer.
- Consult command history.
- View execution results.
- Manage computer records.

The application follows a conventional client-server architecture.

The frontend handles the user interface and communicates with the backend through HTTP requests. The backend handles authentication, permissions, business logic, and database operations.

The Python client is an additional experimental component that demonstrates how an external program can interact with the application.

## Architecture

```text
                  ADMINISTRATOR
                        |
                        v
              +-------------------+
              |   React Frontend  |
              |   TypeScript      |
              +-------------------+
                        |
                     REST API
                        |
                        v
              +-------------------+
              |   Django / DRF    |
              |   Backend         |
              +-------------------+
                        |
                     Database
                        |
                        |
              +-------------------+
              | Experimental      |
              | Python Client     |
              +-------------------+
                        |
                 Local Processing
                        |
                  Execution Results
                        |
                     REST API
                        |
                        v
                  Django Backend
```

The frontend and backend form the actual fullstack application.

The Python client is not a separate product. It exists to experiment with the complete communication workflow.

---

## Main Components

### 1. Backend — Django REST Framework

The backend provides the REST API and handles application data.

Its responsibilities include:

- Administrator authentication.
- User and computer registration.
- Computer information management.
- Computer activity tracking.
- Command creation and storage.
- Command retrieval by registered clients.
- Execution result collection.
- Access control and permissions.

The API separates administrative operations from client-facing operations.

### 2. Frontend — React & TypeScript

The frontend is the main user-facing component of LC2.

It provides an administrator dashboard for interacting with the backend.

Main features:

- Login and authentication.
- Computer overview.
- Computer status indicators.
- Computer detail pages.
- Command creation.
- Command history.
- Execution result visualization.
- Computer deletion.
- Search and status filtering.
- Light and dark themes.

The frontend communicates exclusively with the Django API. It does not communicate directly with Python clients.

### 3. Experimental Client — Python

The repository also contains a small Python client prototype.

Its purpose is to test the interaction between an external program and the web application.

The prototype demonstrates a basic pull-based communication workflow:

1. Register a computer through the backend.
2. Authenticate with the API.
3. Periodically retrieve available commands.
4. Process received instructions locally.
5. Submit execution results to the backend.

**This client is intentionally experimental.**

It was developed to test the API and demonstrate an end-to-end workflow, not to become a reliable or distributable software component.

It does not aim to provide:

- Production-grade reliability.
- Robust cross-platform compatibility.
- Comprehensive error recovery.
- Secure credential management.
- Reliable command delivery guarantees.
- A maintainable installation and update system.
- A polished user experience.

Its implementation is intentionally much simpler than what would be expected from a real remote administration application.

The client also introduces the potentially dangerous behavior of executing instructions received from a remote server. This capability belongs to the experimental client, not to the web dashboard itself.

---

## Technology Stack

| Component | Technologies |
|---|---|
| Backend | Python, Django, Django REST Framework |
| Configuration | Pydantic Settings |
| Database | SQLite |
| Frontend | React, TypeScript, Vite |
| Data fetching | TanStack Query |
| HTTP client | Axios |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Experimental client | Python, Requests |
| Development environment | Docker |

## Project Structure

```text
lc2/
├── api/
│   ├── management/
│   │   └── commands/
│   ├── serializers/
│   ├── views/
│   ├── models.py
│   ├── permissions.py
│   └── urls.py
│
├── client/
│   └── agent/
│       ├── agent.py
│       ├── constants.py
│       ├── executor.py
│       ├── puller.py
│       ├── responder.py
│       └── utils.py
│
├── frontend/
│   └── src/
│       ├── features/
│       │   ├── auth/
│       │   ├── computer/
│       │   └── computers/
│       ├── shared/
│       ├── App.tsx
│       └── main.tsx
│
├── lc2/
│   ├── env.py
│   ├── settings.py
│   ├── exceptions.py
│   └── urls.py
│
├── manage.py
├── requirements.txt
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.12 or a compatible version.
- Node.js and npm.
- Git.

### Backend Setup

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/lc2.git
cd lc2
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it.

Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Linux:

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file in the project root:

```env
DEBUG=True
SECRET_KEY=replace-with-a-development-secret-key

ALLOWED_HOSTS=["127.0.0.1","localhost"]
ALLOWED_ORIGINS=["http://localhost:5173"]

STALE_TIME_DELTA=10
DEAD_TIME_DELTA=500
```

Initialize the database:

```bash
python manage.py migrate --run-syncdb
```

Create an administrator:

```bash
python manage.py createsuperuser
```

Start the backend:

```bash
python manage.py runserver
```

The API will be available at:

```text
http://127.0.0.1:8000/api/
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a frontend `.env` file:

```env
VITE_BACKEND_URL=/api
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

The Vite development server proxies API requests to the local Django backend.

---

## Design Scope and Intentional Limitations

LC2 is deliberately scoped as a personal fullstack learning project, not a complete computer management product.

Some architectural and functional limitations are intentional.

### Backend

- **Single-administrator-oriented design:** Administrative operations are restricted to Django superusers. There is no advanced role or permission hierarchy.
- **Simple user model:** The application does not implement organizations, teams, invitations, or multi-tenant data isolation.
- **One computer per client account:** A computer is associated with a single user through a one-to-one relationship.
- **SQLite:** The database is sufficient for the project's local development scope. Database scaling and multi-instance deployment are outside its objectives.
- **Public registration:** The registration endpoint is accessible without administrator authentication so that the experimental client can register itself. This is a deliberate simplification, not a secure enrollment mechanism.
- **Public setup endpoint:** The setup endpoint is accessible without authentication to make the experimental bootstrap process possible. It is not intended to be an authenticated software distribution service.

### Frontend

- **Administrator-oriented interface:** There is no separate interface for regular users or computer owners.
- **Simple CRUD workflows:** The dashboard focuses on managing computers and their associated commands rather than providing advanced administration features.
- **Polling-oriented interaction:** The application relies on HTTP requests and periodic data retrieval rather than WebSockets or real-time event infrastructure.
- **Local authentication state:** The frontend stores its authentication token in browser local storage. This is a simple implementation suitable for the learning scope, but it does not provide the security properties of an HttpOnly cookie-based session.
- **No advanced data management:** Features such as complex pagination, bulk administration, advanced reporting, and granular filtering are outside the current scope.

These limitations keep the application focused on its main learning objectives instead of introducing unnecessary infrastructure.

### Experimental Client

The Python client has additional limitations because it is a prototype rather than a maintained application.

Its implementation is not intended to guarantee:

- Reliable execution across different operating systems.
- Persistent recovery from network or process failures.
- Exactly-once command execution.
- Secure storage of credentials.
- Safe handling of arbitrary command output.
- Robust installation, upgrades, and removal.

The prototype has not undergone a security audit and must only be used in isolated laboratory environments with systems explicitly owned or authorized by the operator.

---

## Security Considerations

The web application and the experimental client have different security characteristics.

The React frontend does not execute operating system commands. The Django backend stores and distributes command data through its API.

The potentially dangerous capability is introduced by the experimental Python client, which can execute received instructions locally.

However, the complete application should not be considered production-secure simply because the web dashboard itself is a conventional CRUD application.

In particular:

- Registration and setup endpoints are publicly accessible by design.
- Client enrollment is not protected by an administrator-issued enrollment mechanism.
- Authentication and local credential storage in the experimental client are not production-grade.
- The client contains experimental cryptographic practices.
- The application has not undergone a security audit.

Do not expose the experimental client or its execution workflow to untrusted environments.

Docker alone does not guarantee isolation.

---

## Project Status

LC2 is a personal fullstack development and learning project.

The web application implements its main management workflows and provides the primary value of the repository.

The Python client is an additional proof of concept used to test the interaction between the API and an independent program. Its reliability and completeness are not project objectives.

The project is primarily intended to demonstrate practical experience with:

- Fullstack application architecture.
- Django REST Framework.
- React and TypeScript.
- REST API design.
- Authentication and permissions.
- Database modeling.
- Frontend state management.
- Integration between independent application components.

---

## License

No license has been specified yet.

Unless a license is added to the repository, all rights are reserved by the copyright holder.

---

**LC2 — Exploring fullstack development through a practical application instead of another generic CRUD tutorial.**