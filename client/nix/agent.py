from utils import register, PYTHON_EXECUTABLE, HOST_PATH
import subprocess



def create_cronjob():
    result = subprocess.run(
        ["crontab", "-l"],
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
    ).stdout
    result = result.split("\n")
    result = [line for line in result if line]
    files = ["puller.py", "executor.py", "responder.py"]

    jobs = {key:'' for key in files + ["others"]}



    for line in result:
        if not any(map(lambda x: x in line, files)):
            jobs["others"] += f"{line}\n\n"

        for file in files: 
            if file in line:
                jobs[file] = f"{line}"

    for file in files:
        if jobs[file]=='':
            jobs[file] = f"* * * * * {PYTHON_EXECUTABLE} {HOST_PATH/file}\n\n"
            # jobs[file] = f"""(echo "{randrange(60)} */12 * * * python {HOST_PATH/file}") | crontab -\n"""

    cronjob =  f"cat << EOFLINE | crontab -\n{''.join(list(jobs.values()))}\nEOFLINE"
    subprocess.run(['bash', '-c', cronjob])



register()
create_cronjob()