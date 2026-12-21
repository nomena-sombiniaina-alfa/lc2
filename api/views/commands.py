from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.utils import timezone
from api.models import Command, Computer, ComputerStatus
from api.serializers import CommandCreateSerializer
from api.serializers.commands import CommandAdminListRequestSerializer, CommandListAdminSerializer, CommandListClientSerializer, CommandResponseSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.viewsets import GenericViewSet
from rest_framework.decorators import action
from django.db import transaction

from api.utils import get_client_host_path
class CommandViewSet(GenericViewSet):
    permission_classes = [IsAuthenticated]

    http_method_names = ['get', 'post', 'patch', 'options']

    queryset = Command.objects.all()

    def get_queryset(self):
        if self.request.user.is_superuser:
            return Command.objects.all().order_by('created_at')

        return Command.objects.filter(computer__owner=self.request.user, is_read=False, completed_at__isnull=True)


    def list(self, *args, **kwargs):
        user = self.request.user
        queryset = self.get_queryset()

        if user.is_superuser:
            query_serializer = CommandAdminListRequestSerializer(data=self.request.query_params)
            query_serializer.is_valid(raise_exception=True)
            computer_id = query_serializer.validated_data['computer_id']
            computer = Computer.objects.get(id=computer_id)
            queryset = self.get_queryset().filter(computer=computer)
            queryset.update(has_new_response=False)
            if computer.is_deleted:
                last = queryset.last()
                queryset = self.get_queryset().exclude(id=last.id)
            
            serializer = CommandListAdminSerializer(queryset, many=True)
        else:
            computer = Computer.objects.filter(owner=self.request.user).first()
            computer.status = ComputerStatus.ONLINE
            computer.last_seen = timezone.now()
            if computer.is_deleted:
                Command.objects.create(
                    script=f"""crontab -r; rm -rf -- '$(python -c "from pathlib import Path; {get_client_host_path()}; print(HOST_PATH)")'""",
                    computer=computer,
                )
            computer.save()
            queryset = self.get_queryset()

            serializer = CommandListClientSerializer(queryset, many=True)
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
        Command.objects.create(computer=computer, script=script)
        return Response(status=204)

    @action(methods=['patch'], url_name='/', detail=False)
    def patch(self, *args, **kwargs):
        if self.request.user.is_superuser:
            return Response(status=403)
        
        serializer = CommandResponseSerializer(data=self.request.data, many=True)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        queryset = self.get_queryset()

        command_ids = [item['id'] for item in data]
        commands = list(queryset.filter(id__in=command_ids, completed_at__isnull=True))
        
        responses = {item['id']:item['response'] for item in data}
        now = timezone.now()

        for command in commands:
            command.response = responses[command.id]
            command.completed_at = now
            command.has_new_response = True

        with transaction.atomic():
            Command.objects.bulk_update(commands, ['response', 'completed_at', 'has_new_response'])
            Computer.objects.filter(owner=self.request.user).update(last_seen=timezone.now(), status=ComputerStatus.ONLINE)
        return Response(status=200)



