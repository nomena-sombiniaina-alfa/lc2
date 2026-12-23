import subprocess
import json
from utils import read_encrypted_file, write_encrypted_file, COMMAND_PATH, RESPONSE_PATH
from base64 import b64encode
import os

os_name = os.name
for file in COMMAND_PATH.glob("*"):
    try:
        content = read_encrypted_file(file)
        command = json.loads(content)
        
        if os_name == 'nt':
            result = subprocess.run(
                ["powershell.exe", "-NoProfile", "-NonInteractive",  "-ExecutionPolicy", "Bypass",  "-EncodedCommand", b64encode(command['script'].encode("utf-16le")).decode("ascii")],
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True
            )
        elif os_name == 'posix':
            result = subprocess.run(
                ["bash", "-c", command["script"]],
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
            )
        output = result.stdout
        response = {
            "id": command["id"],
            "response": result.stdout
        }
        response_file = RESPONSE_PATH/file.name
        write_encrypted_file(response_file, json.dumps(response))
        file.unlink()
    except Exception as e:
        print(str(e))
        continue