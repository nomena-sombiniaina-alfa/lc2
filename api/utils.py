from django.conf import settings

def get_client_host_path():
    target_dir = settings.CLIENT_DIR/"agent"
    with (target_dir/"constants.py").open() as f:
        lines = f.read().splitlines()
        for line in lines:
            if line.startswith("HOST_PATH"):
                return line