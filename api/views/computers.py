from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet
from api.models import Computer
from api.permissions import IsSuperUser
from api.serializers.computers import ComputerDetailSerializer, ComputerListSerializer
from django.db.models import Q, Count

class ComputerViewSet(GenericViewSet):
    permission_classes = [IsSuperUser]
    def get_queryset(self):
        return Computer.objects.all()

    def retrieve(self, *args, **kwargs):
        computer = self.get_object()
        serializer = ComputerDetailSerializer(computer)
        return Response(serializer.data)

    def list(self, *args, **kwargs):

        queryset = self.get_queryset().annotate(
            new_responses=Count("command", filter=Q(command__has_new_response=True))
        ).order_by('-last_seen', )
        serializer = ComputerListSerializer(queryset, many=True)
        data = serializer.data

        return Response(data)

    def destroy(self, *args, **kwargs):
        computer = self.get_object()
        computer.is_deleted = True
        computer.save()
        return Response(status=204)