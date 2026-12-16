from django.contrib import admin
from .models import CrimeReport, LegalSection


@admin.register(CrimeReport)
class CrimeReportAdmin(admin.ModelAdmin):
    list_display = ('title', 'submitted_by', 'location', 'date_reported')
    list_filter = ('submitted_by', 'city', 'case_closed')
    search_fields = ('title', 'description', 'location', 'city')
    readonly_fields = ('submitted_by',)


@admin.register(LegalSection)
class LegalSectionAdmin(admin.ModelAdmin):
    list_display = ('section_number', 'title', 'ipc_section', 'category')
    list_filter = ('category',)
    search_fields = ('section_number', 'ipc_section', 'title', 'description')
