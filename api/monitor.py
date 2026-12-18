import time
from api.models import Computer
from django.utils import timezone

def start_monitor():
    pass
    while True:
        try:
            now = timezone.now()
            stale_time = now - timezone.timedelta(minutes=2)
            stale_computer = Computer.objects.filter(last_seen__lt=stale_time)
            stale_computer.update(status='stale')
            dead_time = now - timezone.timedelta(minutes=5)
            dead_computers = Computer.objects.filter(last_seen__lt=dead_time)
            dead_computers.update(status='dead')

            time.sleep(10)

        except: 
            continue