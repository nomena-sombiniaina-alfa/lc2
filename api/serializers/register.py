from rest_framework import serializers

from api.serializers.computers import ComputerCreateSerializer

class RegisterSerializer(serializers.Serializer):
    password = serializers.CharField()
    username = serializers.CharField()
    computer = ComputerCreateSerializer()

