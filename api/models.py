from django.db import models
from uuid import uuid4
from django.contrib.auth.models import User
from django.utils import timezone

class ComputerStatus(models.TextChoices):
    ONLINE = "online", "Online"
    STALE = "stale", "Stale"
    DEAD = "dead", "Dead"


class Computer(models.Model):
    id = models.UUIDField(default=uuid4, unique=True, editable=False, primary_key=True)
    status = models.CharField(default=ComputerStatus.ONLINE, choices=ComputerStatus.choices, max_length=6)
    last_seen = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)
    owner = models.OneToOneField(User, on_delete=models.CASCADE)
    
    hostname = models.CharField(max_length=50)
    installation_user = models.CharField()
    home_user = models.CharField()
    os = models.CharField()
    os_release = models.CharField()
    os_version = models.CharField()
    architecture = models.CharField()

    is_deleted = models.BooleanField(default=False)

    def save(self, *args, **kwargs)-> None:
        if not self.id:
            count = Computer.objects.filter(hostname__startswith=self.hostname).count()
            if count:
                self.hostname += f" {count+1}"
        super().save(*args, **kwargs)

class Command(models.Model):
    id = models.UUIDField(default=uuid4, unique=True, editable=False, primary_key=True)
    script = models.TextField()
    response = models.TextField(null=True, blank=True)
    computer = models.ForeignKey(Computer, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    is_read = models.BooleanField(default=False)
    has_new_response = models.BooleanField(default=False)
