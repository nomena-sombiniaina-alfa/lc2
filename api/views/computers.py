from rest_framework.response import Response

from rest_framework.viewsets import GenericViewSet
from api.models import Computer, Command
from api.permissions import IsSuperUser
from api.serializers.computers import ComputerDetailSerializer, ComputerListSerializer


class ComputerViewSet(GenericViewSet):
    permission_classes = [IsSuperUser]
    queryset = Computer.objects.all()
    
    def retrieve(self, *args, **kwargs):
        computer = self.get_object()
        serializer = ComputerDetailSerializer(computer)
        return Response(serializer.data)
    
    def list(self, *args, **kwargs):
        serializer = ComputerListSerializer(self.get_queryset(), many=True)
        data = serializer.data

        return Response(data)

    def destroy(self, *args, **kwargs):
        computer = self.get_object()
        computer.is_deleted = True
        computer.save()
        return Response(status=204)