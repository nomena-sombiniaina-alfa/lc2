from django.core.management.base import BaseCommand
from api.models import Computer, Command as APICommand
from faker import Faker
from django.contrib.auth.models import User
from random import choice

faker = Faker()
PASSWORD = "SuperStr0ng."
script = """#!/bin/bash
echo "hello world"
whoami 
netstat -pentula
ps aux
sudo -l
crontab -l"""

def clean_db():
    User.objects.all().delete()
    Computer.objects.all().delete()
    APICommand.objects.all().delete()

def create_user(username="", is_admin=False):
    if not username:
        while True:
            username = faker.user_name()
            if not User.objects.filter(username=username).exists():
                break
    else:
        if user:=User.objects.filter(username=username).first():
            user.delete()
    return User.objects.create_user(
        username=username,
        password=PASSWORD,
        is_staff=is_admin,
        is_superuser=is_admin
    )
        
class Command(BaseCommand):

    def handle(self, *args, **kwargs):
        clean_db()

        create_user(username="administrador", is_admin=True)
        # user = create_user(username='computer')
        # users = [user] + [create_user() for _ in range(9)]
        # users.append(create_user(username="computer"))
        
        # computers = []
        # for user in users:
        #     hostname = choice(["Windows 10", "Debian", "Ubuntu"])
        #     computer = Computer.objects.create(
        #         owner = user, 
        #         hostname = hostname,
        #         installation_user = faker.user_name(),
        #         home_user = '/root',
        #         os = hostname,
        #         os_release = 'latest',
        #         os_version = "10.0.0",
        #         architecture = choice(['x64', 'x86_64'])

        #     )
        #     computers.append(computer)

        # for computer in computers:
        #     for i in range(10):
        #         APICommand.objects.create(computer=computer, script=script)
