from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.utils import timezone
from api.models import Command, Computer
from api.serializers import CommandCreateSerializer
from api.serializers.commands import CommandPullerSerializer, CommandResponseSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.viewsets import GenericViewSet
from rest_framework.decorators import action

class CommandViewSet(GenericViewSet):
    permission_classes = [IsAuthenticated]

    http_method_names = ['get', 'post', 'patch', 'options']

    queryset = Command.objects.all()

    def get_queryset(self):
        if self.request.user.is_superuser:
            return super().get_queryset()

        return Command.objects.filter(computer__owner=self.request.user, is_read=False, completed_at__isnull=True)


    def list(self, *args, **kwargs):
        if self.request.user.is_superuser:
            return Response(status=403)

        queryset = self.get_queryset()

        # queryset.update(is_read=True)
        
        computer = Computer.objects.get(owner=self.request.user)
        computer.status='online'
        computer.save()
        
        serializer = CommandPullerSerializer(queryset, many=True)
        return Response(serializer.data)

    def create(self, *args, **kwargs):
        if not self.request.user.is_superuser:
            return Response(status=403)

        serializer = CommandCreateSerializer(data=self.request.data)
        serializer.is_valid(raise_exception=True)
        
        data = serializer.validated_data
        computer_id = data["computer_id"]
        script = data["script"]

        computer = get_object_or_404(Computer, id=computer_id)
        command = Command(computer=computer, script=script)
        command.save()
        return Response(status=204)

    @action(methods=['patch'], url_name='/', detail=False)
    def patch(self, *args, **kwargs):
        if self.request.user.is_superuser:
            return Response(status=403)
        serializer = CommandResponseSerializer(data=self.request.data, many=True)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        command_ids = []
        for item in data:
            command = self.queryset.filter(id=item["id"], completed_at__isnull=True).first()
            if not command:
                continue
            command.response = item["response"]
            command.completed_at = timezone.now()
            command.has_new_response = True
            command.save()
            command_ids.append(command.id)
        commands = Command.objects.filter(id__in=command_ids)
        return Response(commands.values())



