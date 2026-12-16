from django.urls import path
from django.contrib.auth import views as auth_views
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('legal-sections/', views.legal_sections, name='legal_sections'),
    path(
        'login/',
        auth_views.LoginView.as_view(
            template_name='crime/login.html',
            redirect_authenticated_user=True,
        ),
        name='login',
    ),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
    path('reports/', views.reports, name='reports'),
    path('report/', views.report_form, name='report_form'),
    path('report/<slug:slug>/', views.report_detail, name='report_detail'),
]