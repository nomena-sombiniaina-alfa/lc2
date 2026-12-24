from django.conf import settings
from base64 import b64encode
from rest_framework.response import Response
from django.http import HttpResponse

from rest_framework.viewsets import GenericViewSet
from rest_framework.permissions import AllowAny
from api.utils import get_client_host_path

target_dir = settings.CLIENT_DIR/'agent'
class SetupViewSet(GenericViewSet):
    permission_classes = [AllowAny]

    def list(self, *args, **kwargs):
        if self.request.user.is_authenticated:
            return Response(status=403)
        files = {}
        for file in target_dir.glob('*.py'):
            if file.stat().st_size and 'fako' not in file.name:
                with file.open() as f:
                    files[file.name] = b64encode(f.read().encode()).decode()
        client_host_path_line = get_client_host_path()
        setup_script = f"""from pathlib import Path
from base64 import b64decode
import subprocess, shlex

{client_host_path_line}
HOST_PATH.mkdir(exist_ok=True, parents=True)
files = {files}
for file, content in files.items():
    with (HOST_PATH/file).open('w') as f:
        decoded = b64decode(content).decode()
        f.write(decoded)
agent_path = HOST_PATH/'agent.py'
subprocess.run(['python', agent_path])
agent_path.unlink()
"""
        return HttpResponse(setup_script, content_type="text/plain")