from django.contrib import admin
from django.urls import path, include
from home.views import Home
urlpatterns = [
    path("", Home.as_view(), name='home'),
    path("<str:pk>", Home.as_view(), name='home'),
]
