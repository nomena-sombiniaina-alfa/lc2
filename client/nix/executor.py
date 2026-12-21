import subprocess
import json
from utils import sleep_jitter, read_encrypted_file, write_encrypted_file, COMMAND_PATH, RESPONSE_PATH



for file in COMMAND_PATH.glob("*"):
    try:
        content = read_encrypted_file(file)
        command = json.loads(content)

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
        print(output)
        response_file = RESPONSE_PATH/file.name
        write_encrypted_file(response_file, json.dumps(response))
        file.unlink()
    except Exception as e:
        print(str(e))
        continue
    # sleep_jitter()