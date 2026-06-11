from django.urls import path
from .views import VoteToggleView, ReportVotesView

urlpatterns = [
    path('<int:report_id>/toggle/', VoteToggleView.as_view(), name='vote-toggle'),
    path('<int:report_id>/count/', ReportVotesView.as_view(), name='vote-count'),
]