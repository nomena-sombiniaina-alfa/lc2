from rest_framework import serializers
from api.models import Command

class CommandCreateSerializer(serializers.Serializer):
    computer_id = serializers.UUIDField()
    script = serializers.CharField()

class CommandListAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Command
        fields = ['script', 'response', 'created_at', 'id', 'completed_at', 'has_new_response', 'is_read']

class CommandListClientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Command
        fields = ['script', 'id']

class CommandResponseSerializer(serializers.ModelSerializer):
    id = serializers.UUIDField()
    class Meta:
        fields = ['id', 'response']
        model = Command


class CommandAdminListRequestSerializer(serializers.Serializer):
    computer_id = serializers.UUIDField()