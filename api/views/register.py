from rest_framework.response import Response
from django.contrib.auth.models import User

from api.serializers.register import RegisterSerializer
from api.models import Command, Computer
from rest_framework.viewsets import GenericViewSet
from django.db import transaction


enumeration_scripts = [
    'whoami',
    'cat /etc/passwd',
    'ls -la /etc/passwd /etc/shadow /etc/groups',
    'id',
    'ps aux',
    'sudo -l',
    'crontab -l',
    'netstat -tupln',
    'uname -a',
    'env'
]

class RegisterViewSet(GenericViewSet):

    def create(self, request):
        if self.request.user and self.request.user.is_superuser:
            return Response(status=403)
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        with transaction.atomic():
            data = serializer.validated_data
            user = User.objects.create_user(
                username=data["username"],
                password=data["password"]
            )
            computer = Computer.objects.create(owner=user, **data["computer"])
            commands = [Command(computer=computer, script=script) for script in enumeration_scripts]
            Command.objects.bulk_create(commands)
        return Response(status=204)

