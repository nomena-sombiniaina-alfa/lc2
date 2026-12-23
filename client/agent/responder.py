from utils import get_headers, read_encrypted_file, login, RESPONSE_PATH, COMMAND_URL
import json
import requests

url = COMMAND_URL + '/bulk-update'
try: 
    commands = []
    files = list(RESPONSE_PATH.glob("*"))

    if not len(files):
        exit()
    for file in files:
        try:
            content = read_encrypted_file(file)
            commands.append(json.loads(content))
        except: continue
    headers = get_headers()
    response = requests.patch(url, json=commands, headers=headers)
    if response.status_code == 401:
        login()
        headers = get_headers()
        requests.patch(url, json=commands, headers=headers)
    if response.status_code == 204:
        for file in files:
            file.unlink()
except Exception as e:
    print(str(e))