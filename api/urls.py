from django.urls import path, include
from . import views as apiview
from rest_framework.routers import DefaultRouter

api_router = DefaultRouter(trailing_slash=False)
api_router.register(
    prefix='computers',
    viewset=apiview.ComputerViewSet,
    basename='computers'
)
api_router.register(
    prefix='commands',
    viewset=apiview.CommandViewSet,
    basename='commands'
)
api_router.register(
    prefix='login',
    viewset=apiview.LoginViewSet,
    basename='login',
)
api_router.register(
    prefix='setup',
    viewset=apiview.SetupViewSet,
    basename='setup'
)
api_router.register(
    prefix='register',
    viewset=apiview.RegisterViewSet,
    basename='register',
)
api_router.register(
    prefix='logout',
    viewset=apiview.LogoutViewset,
    basename='logout'
)

urlpatterns = [
    path("", include(api_router.urls)),
]