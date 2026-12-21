from rest_framework import serializers
from api.models import Computer

class ComputerCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Computer
        fields = ['hostname', 'installation_user', 'home_user', 'os', 'os_release', 'os_version', 'architecture']



class ComputerDetailSerializer(serializers.ModelSerializer):
    owner = serializers.CharField(source='owner.username')
    class Meta:
        fields = '__all__'
        model = Computer

class ComputerListSerializer(serializers.ModelSerializer):
    owner = serializers.CharField(source='owner.username')

    new_responses = serializers.SerializerMethodField()

    class Meta:
        fields = ['id', 'hostname', 'status', 'os', 'last_seen', 'owner', 'new_responses', 'is_deleted']
        model = Computer
    
    def get_new_responses(self, obj):
        return obj.command_set.filter(computer=obj, has_new_response=True).count()

class ComputerClientListSerializer(serializers.ModelSerializer):
    class Meta:
        fields = ['id']
        model = Computer