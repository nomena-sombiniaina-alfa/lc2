from utils import read_encrypted_file, login, RESPONSE_PATH, COMMAND_URL
import json
import requests

headers = login()
commands = []
files = list(RESPONSE_PATH.glob("*"))

if not len(files):
    exit()
for file in files:
    try:
        content = read_encrypted_file(file)
        commands.append(json.loads(content))
        file.unlink()
    except: continue
requests.patch(COMMAND_URL, json=commands, headers=headers)