from rest_framework import serializers

class SetupSerializer(serializers.Serializer):
    target = serializers.CharField()