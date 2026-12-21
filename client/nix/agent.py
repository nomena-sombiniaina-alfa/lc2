from utils import register, PYTHON_EXECUTABLE, HOST_PATH
import subprocess



def create_cronjob():
    try:
        result = subprocess.run(
            ["crontab", "-l"],
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
        ).stdout
        result = result.split("\n")
        result = [line for line in result if line and not line.startswith("no crontab")]
        files = ["puller.py", "executor.py", "responder.py"]

        jobs = {key:'' for key in files + ["others"]}



        for line in result:
            if not any(map(lambda x: x in line, files)):
                jobs["others"] += f"{line}\n\n"

            for file in files: 
                if file in line:
                    jobs[file] = f"{line}\n"

        for file in files:
            if jobs[file]=='':
                jobs[file] = f"""* * * * * {PYTHON_EXECUTABLE} {HOST_PATH/file} >> {HOST_PATH/f"{file}.log"} 2>{HOST_PATH/f"{file}.err"} \n"""
                # jobs[file] = f"""(echo "{randrange(60)} */12 * * * python {HOST_PATH/file}") | crontab -\n"""

        cronjob =  f"cat << EOFLINE | crontab -\n{''.join(list(jobs.values()))}\nEOFLINE\n"
        with open(HOST_PATH/'cron.err', 'w') as err, open(HOST_PATH/'cron.log', 'w') as log:
            subprocess.run(['bash', '-c', cronjob], stderr=err, stdout=log)
    except Exception as e:
        with (HOST_PATH/'error.log').open('w') as f:
            f.write('error creating cronjob' + str(e) + '\n')    



register()
create_cronjob()