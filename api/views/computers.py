from rest_framework.response import Response

from rest_framework.viewsets import GenericViewSet
from api.models import Computer, Command
from api.permissions import IsSuperUser
from api.serializers.computers import ComputerDetailSerializer, ComputerListSerializer
from rest_framework.decorators import action
from api.serializers.commands import CommandListSerializer


class ComputerViewSet(GenericViewSet):
    permission_classes = [IsSuperUser]
    queryset = Computer.objects.all()
    
    def retrieve(self, *args, **kwargs):
        computer = self.get_object()
        serializer = ComputerDetailSerializer(computer)
        return Response(serializer.data)
    
    def list(self, *args, **kwargs):

        serializer = ComputerListSerializer(self.queryset, many=True)
        return Response(serializer.data)

    @action(methods=['get'], detail=True, url_path='commands')
    def list_commands(self, *args, **kwargs):
        computer = self.get_object()
        commands = Command.objects.filter(computer=computer, completed_at__isnull=True)
        commands.update(has_new_response=False)
        serializer = CommandListSerializer(commands, many=True)
        return Response(serializer.data)