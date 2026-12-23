from django.db import models
from uuid import uuid4
from django.contrib.auth.models import User

class PlateformChoice(models.TextChoices):
    NT = ("nt", "nt")
    POSIX = ("posix", "posix")
    
class Computer(models.Model):
    id = models.UUIDField(default=uuid4, editable=False, primary_key=True)
    last_seen = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)
    owner = models.OneToOneField(User, on_delete=models.CASCADE)

    hostname = models.CharField(max_length=255)
    installation_user = models.CharField(max_length=255)
    installation_path = models.CharField(max_length=255)
    home_user = models.CharField(max_length=512)
    os = models.CharField(max_length=100)
    os_release = models.CharField(max_length=100)
    os_version = models.CharField(max_length=255)
    architecture = models.CharField(max_length=50)
    
    is_deleted = models.BooleanField(default=False)

    plateform = models.CharField(choices=PlateformChoice, max_length=10, null=True)


class Command(models.Model):
    id = models.UUIDField(default=uuid4, unique=True, editable=False, primary_key=True)
    script = models.TextField()
    response = models.TextField(null=True, blank=True)
    computer = models.ForeignKey(Computer, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    is_read = models.BooleanField(default=False)
    has_new_response = models.BooleanField(default=False)
    is_deletion_script = models.BooleanField(default=False)
