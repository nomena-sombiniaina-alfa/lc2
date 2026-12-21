from rest_framework.viewsets import GenericViewSet
from rest_framework.authtoken.models import Token
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response


class LogoutViewset(GenericViewSet):
    queryset= Token.objects.all()
    permission_classes = [IsAuthenticated]
    def create(self, request, *args, **kwargs):
        request.user.auth_token.delete()
        return Response(status=204)