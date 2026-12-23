from pathlib import Path
import os

HOST = 'host.docker.internal' if os.name == 'posix' else '10.0.2.3'
BACKEND_URL = f"http://{HOST}:8000/api" 
REGISTRATION_URL = BACKEND_URL + "/register"
LOGIN_URL = BACKEND_URL + "/login"
COMMAND_URL = BACKEND_URL + "/commands"


HOST_PATH = Path.home()/"lc2"
HOST_PATH.mkdir(exist_ok=True, parents=True)

COMMAND_PATH = HOST_PATH/"commands"
RESPONSE_PATH = HOST_PATH/"responses"

COMMAND_PATH.mkdir(parents=True, exist_ok=True)
RESPONSE_PATH.mkdir(parents=True, exist_ok=True)


USERNAME_PATH = HOST_PATH/"username.txt"
PASSWORD_PATH = HOST_PATH/"password.txt"

PYTHON_EXECUTABLE = '/opt/venv/bin/python'

