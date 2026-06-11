from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Agency, AgencyStatusUpdate
from .serializers import AgencySerializer, AgencyStatusUpdateSerializer
from reports.models import Report
from reports.serializers import ReportSerializer


class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user.is_authenticated and request.user.role == 'admin'


class AgencyListCreateView(generics.ListCreateAPIView):
    queryset = Agency.objects.all()
    serializer_class = AgencySerializer
    permission_classes = [IsAdminOrReadOnly]


class AgencyDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Agency.objects.all()
    serializer_class = AgencySerializer
    permission_classes = [IsAdminOrReadOnly]


class UpdateReportStatusView(APIView):
    """Authority updates the status of a report"""
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, report_id):
        if request.user.role not in ['authority', 'admin']:
            return Response(
                {'error': 'Permission denied'},
                status=status.HTTP_403_FORBIDDEN
            )

        try:
            report = Report.objects.get(id=report_id)
        except Report.DoesNotExist:
            return Response(
                {'error': 'Report not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        new_status = request.data.get('status')
        note = request.data.get('note', '')

        valid_statuses = ['pending', 'under_review', 'in_progress', 'resolved']
        if new_status not in valid_statuses:
            return Response(
                {'error': f'Invalid status. Choose from {valid_statuses}'},
                status=status.HTTP_400_BAD_REQUEST
            )

        old_status = report.status
        report.status = new_status
        report.save()

        # Only log if user belongs to an agency
        agency = request.user.agencies.first()
        if agency:
            AgencyStatusUpdate.objects.create(
                agency=agency,
                report=report,
                updated_by=request.user,
                old_status=old_status,
                new_status=new_status,
                note=note
            )

        return Response({
            'message': 'Status updated successfully',
            'report_id': report.id,
            'old_status': old_status,
            'new_status': new_status,
            'note': note
        })