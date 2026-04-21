"""
URL configuration for core project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from fitness.views import UserProfileViewSet, ActivityViewSet, NutritionViewSet, GoalViewSet

# 1. Router initialize kora
router = DefaultRouter()

# 2. Shob ViewSet gulo register kora
router.register(r'profiles', UserProfileViewSet)
router.register(r'activities', ActivityViewSet)
router.register(r'nutrition', NutritionViewSet)
router.register(r'goals', GoalViewSet)

# 3. URL patterns set kora
urlpatterns = [
    path('admin/', admin.site.urls),          # Admin panel er jonno
    path('api/', include(router.urls)),      # API er main entry point
]