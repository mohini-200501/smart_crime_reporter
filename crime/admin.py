from django.contrib import admin
from .models import CrimeReport


@admin.register(CrimeReport)
class CrimeReportAdmin(admin.ModelAdmin):
    list_display = ('title', 'submitted_by', 'location', 'date_reported')
    list_filter = ('submitted_by', 'city', 'case_closed')
    search_fields = ('title', 'description', 'location', 'city')
    readonly_fields = ('submitted_by',)
