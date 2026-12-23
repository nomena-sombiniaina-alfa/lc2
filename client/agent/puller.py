from utils import get_headers, login
import requests
from utils import write_encrypted_file, COMMAND_PATH, COMMAND_URL
import json




count = len(list(COMMAND_PATH.glob("*")))
url = COMMAND_URL + '/consume'
try:
    headers = get_headers()


    response = requests.post(url, headers=headers)
    if response.status_code == 401:
        login()
        headers = get_headers()
        response = requests.post(url, headers=headers)

    commands = response.json()
    for i, command in enumerate(commands, start=1):
        filepath = COMMAND_PATH/f"Command {i + count}.txt"
        write_encrypted_file(filepath, json.dumps(command))
except Exception as e:
    print(str(e))
