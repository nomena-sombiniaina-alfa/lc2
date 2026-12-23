from utils import register
from constants import HOST_PATH, PYTHON_EXECUTABLE
import subprocess
import sys, os


executable_files = ["puller.py", "executor.py", "responder.py"]



def create_cronjob():
    try:
        result = subprocess.run(
            ["crontab", "-l"],
            capture_output=True,
            text=True
        )
        if result.returncode not in (0, 1):
            raise RuntimeError(result.stderr)

        existing_jobs = result.stdout.splitlines()
        managed_jobs = []

        for line in existing_jobs:
            if not line.strip():
                continue

            if not any(file in line for file in executable_files):
                managed_jobs.append(line)
                continue

            managed_jobs.append(line)
        for file in executable_files:
            script_path = HOST_PATH / file

            if not any(str(script_path) in line for line in managed_jobs):
                managed_jobs.append(
                    f"* * * * * {PYTHON_EXECUTABLE} "
                    f"{script_path} "
                )
        subprocess.run(
            ["crontab", "-"],
            input = "\n".join(managed_jobs) + "\n",
            check = True,
            text = True
        )

    except Exception as e:
        print(f"Error creating cronjob: {e}\n")

def create_schtask():
    for file in executable_files:
        path = HOST_PATH/file
        subprocess.run([
            "schtasks",
            "/Create",
            "/TN", fr"LC2\{path.stem}",
            "/TR", f"conhost.exe --headless {sys.executable} {str(path)}",
            "/SC", "MINUTE",
            "/MO", "1",
            "/F"
        ])



register()

os_name = os.name
if os_name == 'nt':
    create_schtask()
elif os_name == 'posix':
    create_cronjob()