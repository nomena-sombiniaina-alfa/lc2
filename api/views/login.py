from django.utils import timezone
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet
from rest_framework.permissions import AllowAny
from api.models import Computer, ComputerStatus
from api.serializers.login import LoginSerializer
from rest_framework.decorators import action


class LoginViewSet(GenericViewSet):
    queryset = Token.objects.all()
    permission_classes = [AllowAny]
    authentication_classes = []
    
    def create(self, request, *args, **kwargs):
        serializer = LoginSerializer(
            data=request.data,
        )

        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data["user"]

        token, _ = Token.objects.get_or_create(user=user)
        Computer.objects.filter(owner=user).update(last_seen=timezone.now(), status=ComputerStatus.ONLINE)
        return Response({
            "token": token.key,
            "is_superuser": user.is_superuser,
        })

