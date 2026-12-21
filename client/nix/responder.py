from utils import get_headers, read_encrypted_file, login, RESPONSE_PATH, COMMAND_URL
import json
import requests

try: 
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
    headers = get_headers()
    response = requests.patch(COMMAND_URL, json=commands, headers=headers)
    if response.status_code == 401:
        login()
        headers = get_headers()
        requests.patch(COMMAND_URL, json=commands, headers=headers)
        
except Exception as e:
    print(str(e))