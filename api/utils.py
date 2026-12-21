from django.conf import settings

def get_client_host_path():
    target_dir = settings.CLIENT_DIR/"nix"
    with (target_dir/"utils.py").open() as f:
        lines = f.readlines()
        for line in lines:
            if line.startswith("HOST_PATH"):
                return line