from rest_framework import serializers
from .models import Report
from users.serializers import UserSerializer

class StatusUpdateSerializer(serializers.Serializer):
    old_status = serializers.CharField()
    new_status = serializers.CharField()
    note = serializers.CharField()
    created_at = serializers.DateTimeField()
    updated_by = UserSerializer()


class ReportSerializer(serializers.ModelSerializer):
    reported_by = UserSerializer(read_only=True)
    vote_count = serializers.SerializerMethodField()
    status_updates = StatusUpdateSerializer(many=True, read_only=True)

    class Meta:
        model = Report
        fields = [
            'id', 'title', 'description', 'category', 'status', 'priority',
            'latitude', 'longitude', 'address', 'image',
            'reported_by', 'assigned_to', 'vote_count', 'status_updates',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['status', 'priority', 'assigned_to', 'reported_by']

    def get_vote_count(self, obj):
        return obj.votes.count()