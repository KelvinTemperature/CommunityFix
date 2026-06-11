from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions, status
from .models import Vote
from reports.models import Report

class VoteToggleView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, report_id):
        try:
            report = Report.objects.get(id=report_id)
        except Report.DoesNotExist:
            return Response(
                {'error': 'Report not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        vote, created = Vote.objects.get_or_create(
            user=request.user,
            report=report
        )

        if not created:
            # Already voted — remove the vote (toggle off)
            vote.delete()
            return Response({
                'message': 'Vote removed',
                'voted': False,
                'vote_count': report.votes.count()
            })

        return Response({
            'message': 'Vote added',
            'voted': True,
            'vote_count': report.votes.count()
        }, status=status.HTTP_201_CREATED)


class ReportVotesView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, report_id):
        try:
            report = Report.objects.get(id=report_id)
        except Report.DoesNotExist:
            return Response(
                {'error': 'Report not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        vote_count = report.votes.count()
        user_voted = False

        if request.user.is_authenticated:
            user_voted = report.votes.filter(user=request.user).exists()

        return Response({
            'vote_count': vote_count,
            'user_voted': user_voted,
        })