from django.urls import path
from .views import AgencyListCreateView, AgencyDetailView, UpdateReportStatusView

urlpatterns = [
    path('', AgencyListCreateView.as_view(), name='agency-list-create'),
    path('<int:pk>/', AgencyDetailView.as_view(), name='agency-detail'),
    path('reports/<int:report_id>/status/', UpdateReportStatusView.as_view(), name='update-report-status'),
]