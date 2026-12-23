from rest_framework import serializers
from api.models import Computer
from django.utils import timezone
from django.conf import settings


class GetStatusMixin:
    def get_status(self, obj):
        now = timezone.now()
        stale_time = now - timezone.timedelta(minutes = settings.STALE_TIME_DELTA)
        dead_time = now - timezone.timedelta(minutes = settings.DEAD_TIME_DELTA)

        if obj.last_seen < dead_time or obj.is_deleted:
            return "dead"
        elif obj.last_seen < stale_time:
            return "stale"
        else :
            return "online"

class ComputerCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Computer
        fields = ['hostname', 'installation_user', 'home_user', 'os', 'os_release', 'os_version', 'architecture', 'installation_path', 'plateform']



class ComputerDetailSerializer(GetStatusMixin, serializers.ModelSerializer):
    owner = serializers.CharField(source='owner.username')
    status = serializers.SerializerMethodField()

    class Meta:
        fields = '__all__'
        model = Computer

class ComputerListSerializer(GetStatusMixin, serializers.ModelSerializer):
    owner = serializers.CharField(source='owner.username')
    new_responses = serializers.IntegerField(read_only=True)
    status = serializers.SerializerMethodField()


    class Meta:
        fields = ['id', 'hostname', 'status', 'os', 'last_seen', 'owner', 'new_responses', 'is_deleted']
        model = Computer


class ComputerClientListSerializer(serializers.ModelSerializer):
    class Meta:
        fields = ['id']
        model = Computer