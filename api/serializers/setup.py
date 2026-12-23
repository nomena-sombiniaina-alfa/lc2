from rest_framework import serializers
from api.models import PlateformChoice
class SetupSerializer(serializers.Serializer):
    target = serializers.ChoiceField(choices=PlateformChoice)