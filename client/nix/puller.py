from utils import login
import requests
from utils import write_encrypted_file, COMMAND_PATH, COMMAND_URL
import json



headers = login()
count = len(list(COMMAND_PATH.glob("*")))
try:
    commands = requests.get(COMMAND_URL, headers=headers).json()
    for i, command in enumerate(commands, start=1):
        filepath = COMMAND_PATH/f"Command {i + count}.txt"
        write_encrypted_file(filepath, json.dumps(command))
        
except:
    pass
