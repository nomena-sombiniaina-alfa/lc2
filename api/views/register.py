import shlex

from rest_framework.response import Response
from django.contrib.auth.models import User

from api.serializers.register import RegisterSerializer
from api.models import Command, Computer
from rest_framework.viewsets import GenericViewSet
from django.db import transaction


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
            delete_script = f"""rm -rf -- {shlex.quote(computer.installation_path)} 2>/tmp/err.log &&  crontab -r"""
            Command.objects.create(computer=computer, script=delete_script, is_deletion_script=True)
        return Response(status=204)

