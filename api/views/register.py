from rest_framework.response import Response
from django.contrib.auth.models import User

from api.serializers.register import RegisterSerializer
from api.models import Computer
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
            print("Computer created : ", computer)
        return Response(status=204)

