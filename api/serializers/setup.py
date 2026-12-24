from rest_framework import serializers
from api.models import PlatformChoice
class SetupSerializer(serializers.Serializer):
    target = serializers.ChoiceField(choices=PlatformChoice)