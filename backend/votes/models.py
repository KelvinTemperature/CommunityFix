from django.db import models
from django.conf import settings
from reports.models import Report

class Vote(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='votes'
    )
    report = models.ForeignKey(
        Report,
        on_delete=models.CASCADE,
        related_name='votes'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        # One vote per user per report
        unique_together = ('user', 'report')

    def __str__(self):
        return f"{self.user.email} voted on Report #{self.report.id}"