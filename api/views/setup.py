from rest_framework.views import APIView
from django.conf import settings
from base64 import b64encode
from rest_framework.response import Response
from django.http import HttpResponse

from api.serializers.setup import SetupSerializer
from rest_framework.viewsets import GenericViewSet
from rest_framework.mixins import ListModelMixin
from rest_framework.permissions import IsAuthenticated


class SetupViewSet(ListModelMixin, GenericViewSet):
    def list(self, *args, **kwargs):
        if self.request.user.is_authenticated:
            return Response(status=403)
        serializer = SetupSerializer(data = self.request.query_params)
        serializer.is_valid(raise_exception=True)
        target = serializer.validated_data['target']
        if target=="nix":
            target_dir = settings.CLIENT_DIR/"nix"
            files = {}
            for file in target_dir.glob('*.py'):
                if file.stat().st_size:
                    with file.open() as f:
                        files[file.name] = b64encode(f.read().encode()).decode()
            with (target_dir/"utils.py").open() as f:
                lines = f.readlines()
                for line in lines:
                    if line.startswith("HOST_PATH"):
                        break
            setup_script = f"""from pathlib import Path
from base64 import b64decode
import subprocess

{line}
HOST_PATH.mkdir(exist_ok=True, parents=True)
files = {files}
for file, content in files.items():
    with (HOST_PATH/file).open('w') as f:
        decoded = b64decode(content).decode()
        f.write(decoded)
with (HOST_PATH/'host.log').open('w') as log, (HOST_PATH/'host.err').open('w') as err:
    subprocess.run(['python', HOST_PATH/'agent.py'], stdout=log, stderr=err, text=True)
"""
            return HttpResponse(setup_script, content_type="text/plain")
        return Response("Not implemented yet", status=500)