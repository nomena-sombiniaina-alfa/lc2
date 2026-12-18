from rest_framework import serializers
from api.models import Command

class CommandCreateSerializer(serializers.Serializer):
    computer_id = serializers.UUIDField()
    script = serializers.CharField()

class CommandListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Command
        fields = ['script', 'response', 'created_at', 'id', 'completed_at']

class CommandResponseSerializer(serializers.ModelSerializer):
    id = serializers.UUIDField()
    class Meta:
        fields = ['id', 'response']
        model = Command

class CommandPullerSerializer(serializers.ModelSerializer):
    class Meta:
        fields = ['id', 'script']
        model = Command