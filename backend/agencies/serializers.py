from rest_framework import serializers
from .models import Agency, AgencyStatusUpdate
from users.serializers import UserSerializer

class AgencySerializer(serializers.ModelSerializer):
    members = UserSerializer(many=True, read_only=True)

    class Meta:
        model = Agency
        fields = [
            'id', 'name', 'description', 'email', 'phone',
            'category', 'logo', 'members', 'created_at', 'updated_at'
        ]


class AgencyStatusUpdateSerializer(serializers.ModelSerializer):
    updated_by = UserSerializer(read_only=True)

    class Meta:
        model = AgencyStatusUpdate
        fields = [
            'id', 'agency', 'report', 'updated_by',
            'old_status', 'new_status', 'note', 'created_at'
        ]
        read_only_fields = ['updated_by', 'old_status']