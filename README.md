# LC2 — Full-Stack Management Dashboard

LC2 is a personal full-stack development project built with **Django REST Framework, React, and TypeScript**.

The project explores the development of a complete web application around a simplified Command and Control (C2) architecture. Its primary purpose is to practice real-world software development: designing a REST API, managing application data, handling authentication and permissions, and building a responsive frontend.

The application is composed of three independent parts: a Django backend, a React management dashboard, and an experimental Python client for Linux.

> [!CAUTION]
> **LC2 is a malware prototype, not a legitimate remote administration tool.**
>
> Its Linux client can retrieve instructions from a remote server and execute them locally. This behavior is inherently dangerous.
>
> Never run this project on a personal workstation, corporate environment, production infrastructure, or any system without explicit authorization. Use only isolated, disposable laboratory environments.
>
> The project is experimental, unaudited, and not suitable for production use.

## Overview

LC2 consists of three main components:

### Backend — Django REST Framework

The backend acts as the central API and coordinates communication between the dashboard and registered computers.

Its responsibilities include:

- User authentication and access control.
- Computer registration and information management.
- Command creation and storage.
- Providing pending commands to registered clients.
- Receiving and storing execution results.
- Tracking computer status and activity.

The management endpoints are restricted to authenticated administrators. The client-facing endpoints handle the communication between registered machines and the server.

### Frontend — React & TypeScript

The frontend is an administrator-only management dashboard.

It provides an interface to:

- Authenticate administrators.
- Browse registered computers and their statuses.
- Inspect computer information.
- Submit commands to selected computers.
- Browse command history and execution results.
- Manage the available computer records.

The frontend communicates exclusively with the Django API. It does not communicate directly with the Linux clients.

### Client — Python (Linux)

The client is an experimental Linux prototype responsible for communicating with the central server.

It periodically contacts the API to retrieve pending instructions, processes them locally, and sends the resulting output back to the server.

Its communication follows a pull-based model: the client initiates communication rather than maintaining a permanent connection to the backend.

This component is intentionally included to complete the application's client-server architecture, but it is also the most dangerous part of the project.

## Architecture

The general communication flow is:

1. A Linux client registers with the backend.
2. The administrator accesses the React dashboard.
3. The administrator selects a computer and submits a command.
4. The backend stores the command.
5. The client periodically retrieves its pending commands.
6. The client processes the instructions and returns their results.
7. The backend stores the responses, which become available in the dashboard.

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
              |   Central API     |
              +-------------------+
                        |
                +-------+-------+
                |               |
             Database       REST API
                                |
                         +------+------+
                         |             |
                         v             v
                    Linux Client  Linux Client
                    (Python)      (Python)
```

All application data and communication between the dashboard and clients are handled by the backend.

## Technology Stack

| Component | Main technologies |
|---|---|
| Backend | Python, Django, Django REST Framework |
| Frontend | React, TypeScript, Vite |
| Data fetching | TanStack Query, Axios |
| UI | Tailwind CSS, Lucide React |
| Database | SQLite |
| Linux client | Python, Requests |
| Development environment | Docker |

## Project Structure

```text
lc2/
├── api/                 # Django REST API
├── client/
│   ├── nix/             # Experimental Linux client
│   ├── Dockerfile
│   └── Docker-compose.yaml
├── frontend/            # React application
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
├── lc2/                 # Django project configuration
├── manage.py
└── requirements.txt
```

## Project Status

LC2 is a personal development prototype, not a finished or production-ready application.

The main focus is on full-stack development, application architecture, API design, frontend state management, and the integration of independent components.

Some aspects of the implementation remain experimental, particularly client communication, error handling, and security.

**This project has not undergone a security audit.**

## Security Notice

The client implements potentially harmful behaviors, including remote command execution and periodic communication with a central server.

Additional limitations include experimental authentication and communication mechanisms, incomplete security controls, and cryptographic practices that are not suitable for protecting sensitive information.

Docker alone does not guarantee isolation.

Do not expose the application to the Internet, connect it to a production network, or use it on systems containing personal or confidential data.

Use only isolated laboratory environments with disposable machines and test data.