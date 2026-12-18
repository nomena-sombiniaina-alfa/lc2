# LC2 — Educational Mini C2 (Django / React)

> **WARNING — MALICIOUS BEHAVIOR**
>
> LC2 is an educational project that reproduces, on a small scale, some mechanisms of a *Command and Control* (C2) system. Its client can receive instructions from a server and execute commands on the machine where it runs.
>
> **This behavior is inherently dangerous and malicious in nature.** This project is not intended for legitimate everyday use, routine machine administration, or deployment on third-party systems. It is provided exclusively for educational purposes, demonstrations, and experimentation in an isolated laboratory, using machines owned by the user or for which explicit authorization has been obtained.
>
> **LC2 can be deployed in a controlled laboratory to demonstrate the general operation of a simplified C2 system. This does not mean that it is safe, reliable, or ready for production deployment.**

## Overview

LC2 is a personal project developed for educational purposes. It combines two main learning objectives:

1. **Understanding the general operation of a simplified C2 system**: a central server, a management interface, and a laboratory client communicating with each other.
2. **Practicing full-stack development** using Django and Django REST Framework for the backend, and React and TypeScript for the frontend.

The project consists of three independent components that work together:

- **Django Backend**: central API, user and machine management, command creation, and command result collection.
- **React Frontend**: operator dashboard, machine monitoring, command submission, and result visualization.
- **Python Linux Client**: server registration, periodic command retrieval, local command execution, and result transmission.

Together, these components demonstrate the general operation of a C2-like client-server architecture, from command creation to result collection.

This is an intentionally simple prototype. Its primary purpose is educational: understanding how the components of such an application interact while learning how to build a complete web application.

## Project Nature and Usage Restrictions

LC2 is a dual-use project whose client implements behaviors comparable to those found in C2 malware. It should therefore not be presented as a simple remote administration tool.

**Intended uses:**

- Educational demonstration of a simplified C2 architecture.
- Experimentation in an isolated and controlled local laboratory.
- Learning Django, Django REST Framework, React, and TypeScript.
- Studying client-server architecture and API communication.
- Analyzing the security risks associated with a prototype.

**Unintended uses:**

- Operating against third-party machines or networks.
- Deployment on an organization's infrastructure.
- Administration of workstations or servers in real-world environments.
- Stealth, unauthorized access, surveillance, or persistence on a system.
- Distribution as an operational C2 service.

Only use this project on systems you own or are explicitly authorized to test. Do not expose it to the Internet or connect it to a production network.

## This Project Is Not an Alternative to Sliver or Empire

LC2 **is not a professional C2 framework** and does not claim to provide the features, reliability, security, or maturity of established tools such as [Sliver](https://github.com/BishopFox/sliver) or [Empire](https://github.com/BC-SECURITY/Empire).

It is a small educational project consisting of a management interface and an experimental client-server communication mechanism. It does not provide the guarantees required to be considered an operational platform.

It must not be used as a real Red Team tool, for production penetration testing, or for remote system administration.

## Architecture

The project is organized around three independent components, each with a specific responsibility.

### 1. Django Backend — Central API

The backend is the core of the system. Developed with Python, Django, and Django REST Framework, it exposes a REST API that handles communication between the web interface and Linux clients.

Its main responsibilities include:

- Managing users and authentication.
- Registering and identifying client machines.
- Storing machine-related information.
- Creating and managing commands intended for clients.
- Receiving and storing command execution results.
- Providing the data required by the management interface.

It therefore acts as the central server: it stores information and coordinates communication between the different components.

### 2. React Frontend — Management Interface

The frontend is a web application developed with React and TypeScript. It provides a graphical interface through which the operator can access and manage the information exposed by the backend.

Its main responsibilities include:

- Authenticating users with the server.
- Displaying the list of registered machines.
- Viewing machine information and status.
- Creating and submitting commands to the backend.
- Viewing previously created commands.
- Displaying responses returned by clients.
- Presenting information through a management dashboard.

The frontend does not communicate directly with client machines. All communication goes through the Django API.

### 3. Python Linux Client — Laboratory Agent

The client is an experimental Python program designed for Linux environments. It represents the component running on the client machine.

Its main responsibilities include:

- Registering with the central server.
- Communicating periodically with the API.
- Retrieving available commands.
- Executing received commands locally.
- Sending execution results back to the server.
- Repeating this cycle according to its scheduling mechanism.

It operates periodically: it contacts the server to retrieve available instructions, processes the commands it receives, and transmits the corresponding results.

**Warning:** retrieving and executing remote commands is dangerous behavior. The client must only be executed in an authorized and isolated laboratory environment.

### Overall Communication Flow

The general operation can be summarized as follows:

1. The Linux client registers with the backend.
2. The frontend retrieves information about registered machines.
3. The operator creates a command through the interface.
4. The backend stores the command.
5. The client periodically communicates with the server and retrieves the instructions intended for it.
6. The client executes the command locally and sends its result back.
7. The backend stores the response, allowing the frontend to display it.

## Project Structure

```text
lc2/
├── api/                 # Django API: models, serializers, views, and permissions
├── client/
│   ├── nix/             # Experimental Python client for Linux
│   ├── Dockerfile
│   └── Docker-compose.yaml
├── frontend/            # React / TypeScript interface
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── context/     # React contexts
│   │   ├── pages/       # Application pages
│   │   └── services/    # API calls and utility functions
│   └── package.json
├── lc2/                 # Django project configuration
├── manage.py
└── requirements.txt
```

## Technologies Used

| Component | Technologies |
|---|---|
| Backend | Python, Django, Django REST Framework |
| Frontend | React, TypeScript, Vite |
| UI | Tailwind CSS, Lucide |
| Frontend data management | TanStack Query, Axios |
| Database | SQLite |
| Linux Client | Python, Requests |
| Testing Environment | Docker, Debian |

## Learning Objectives

### Backend Development — Django

- Organizing a Django project and separating responsibilities.
- Designing database models and their relationships.
- Building a REST API with Django REST Framework.
- Using serializers, ViewSets, routers, and permissions.
- Understanding authentication and access control.
- Handling errors and testing API endpoints.

### Frontend Development — React / TypeScript

- Organizing a React application using components and pages.
- Defining types for data exchanged with the API.
- Consuming an API using Axios.
- Managing remote data with TanStack Query.
- Building a dashboard interface.
- Handling loading states, errors, and navigation.

### Understanding a Simplified C2 Architecture

- Identifying the roles of the server, interface, and client.
- Understanding periodic client-server communication.
- Observing how machines and communication exchanges are represented in an interface.
- Identifying the security risks associated with remote command execution.

The goal is not to develop a stealth tool or a complete offensive framework, but to understand the components of a simplified C2 architecture and the risks associated with it.

## Project Status

LC2 is a learning prototype. Its features are experimental, and some workflows may be incomplete or contain errors.

Known issues include:

- Client registration and serializer consistency.
- Resource and response access control.
- Command history retrieval.
- Inconsistencies between some API routes and client requests.
- Machine presence and status management.
- Communication reliability and error handling.
- Dependency configuration and documentation.

The repository has not undergone a security audit or real-world validation.

## Installation and Laboratory Demonstration

Installation instructions have not yet been finalized. The backend's `requirements.txt` file is currently empty, meaning Python dependencies must be identified and installed separately.

The frontend uses npm and Vite. The Linux client includes a Dockerfile and a Compose file, but their presence does not mean the environment is secure by default.

Any demonstration must remain within an isolated laboratory, using test machines and without exposure to a production network. Check network settings, mounted volumes, and container privileges before starting the components.

## Security Warnings

**This project is neither secure, audited, nor suitable for production use.**

The prototype contains dangerous behaviors and known limitations, including:

- The Python client can execute shell commands received from the server.
- The client includes a periodic scheduling mechanism.
- Authentication and authorization controls are incomplete.
- Some operations do not sufficiently verify resource ownership.
- Communications and credentials do not benefit from a security architecture suitable for real-world use.
- The mechanism presented as encryption does not provide reliable cryptographic protection: the key is stored alongside the encrypted content, and the encryption mode used does not provide data authentication.
- Error handling, state management, and network communication remain experimental.

These weaknesses may result in unintended actions, data exposure, or compromise of a laboratory machine.

### Minimum Precautions for Laboratory Demonstrations

- Use a virtual machine or disposable laboratory environment.
- Isolate the laboratory network from production networks and the Internet whenever possible.
- Do not mount personal or sensitive directories inside containers.
- Do not run the client with elevated privileges.
- Use only test accounts, data, and machines.
- Destroy or reset the environment after experimentation.
- Never consider Docker alone as a guarantee of isolation: container privileges, mounted volumes, capabilities, and network access also matter.

The fact that the project can run in a laboratory does not constitute a security validation.

## Project Status Summary

| Item | Status |
|---|---|
| Purpose | Learning and laboratory demonstration |
| Nature | Simplified C2 prototype with dangerous behavior |
| Backend | Django / DRF |
| Frontend | React / TypeScript |
| Client | Python for Linux |
| Security Audit | None |
| Production Ready | **No** |
| Use on Third-Party Systems | **Not Authorized** |

## License and Disclaimer

This repository is shared for educational purposes and personal research. It is provided "as is", without any guarantee of functionality, security, or suitability for a particular purpose.

Users are responsible for their experimentation environment and must comply with applicable laws and obtain authorization from the owners of the systems they use.

---

**LC2 — Educational Django / React mini-project and simplified C2 demonstrator. Dangerous behavior. Isolated laboratory use only. Not audited. Not intended for production.**