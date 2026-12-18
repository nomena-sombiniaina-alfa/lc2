from django.contrib import admin
from django.urls import path, include
from api.urls import api_router

urlpatterns = [
    path('api/', include("api.urls"))
]
