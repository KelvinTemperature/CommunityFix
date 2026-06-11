from django.db import models
from django.conf import settings

class Agency(models.Model):
    CATEGORY_CHOICES = (
        ('pothole', 'Pothole'),
        ('streetlight', 'Broken Streetlight'),
        ('flooding', 'Flooding / Drainage'),
        ('waste', 'Illegal Dumping / Waste'),
        ('water', 'Water Supply Failure'),
        ('road', 'Broken Road'),
        ('environmental', 'Environmental Hazard'),
        ('facility', 'Abandoned Facility'),
        ('other', 'Other'),
    )

    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15, blank=True, null=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    logo = models.ImageField(upload_to='agencies/', blank=True, null=True)

    # Agency members (authority users)
    members = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        blank=True,
        related_name='agencies'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ['name']
        verbose_name_plural = 'Agencies'


class AgencyStatusUpdate(models.Model):
    """Tracks every status change an agency makes on a report"""
    from reports.models import Report

    agency = models.ForeignKey(
        Agency,
        on_delete=models.CASCADE,
        related_name='status_updates'
    )
    report = models.ForeignKey(
        'reports.Report',
        on_delete=models.CASCADE,
        related_name='status_updates'
    )
    updated_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True
    )
    old_status = models.CharField(max_length=20)
    new_status = models.CharField(max_length=20)
    note = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.agency.name} updated Report #{self.report.id}: {self.old_status} → {self.new_status}"