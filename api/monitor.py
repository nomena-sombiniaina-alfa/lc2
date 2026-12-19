import time
from api.models import Computer
from django.utils import timezone

MONITOR_LAPS = 2

def start_monitor():
    while True:
        try:
            now = timezone.now()
            stale_time = now - timezone.timedelta(minutes=MONITOR_LAPS)
            dead_time = now - timezone.timedelta(minutes=5)
            stale_computer = Computer.objects.filter(last_seen__lt=stale_time, last_seen__gt=dead_time)
            stale_computer.update(status='stale')
            dead_computers = Computer.objects.filter(last_seen__lt=dead_time)
            dead_computers.update(status='dead')
        except Exception as e: 
            print(str(e))
        finally:
            time.sleep(MONITOR_LAPS*60)