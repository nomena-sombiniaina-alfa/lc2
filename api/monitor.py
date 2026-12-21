import time
from api.models import Computer, ComputerStatus
from django.utils import timezone
from django.db.models import Q

MONITOR_LAPS = 10
DEAD_LAPS = 600
def start_monitor():
    while True:
        try:
            now = timezone.now()
            stale_time = now - timezone.timedelta(minutes=MONITOR_LAPS)
            dead_time = now - timezone.timedelta(minutes=DEAD_LAPS)
            stale_computer = Computer.objects.filter(last_seen__range=(dead_time, stale_time))
            stale_computer.update(status=ComputerStatus.STALE)

            dead_computers = Computer.objects.filter(last_seen__lt=dead_time)
            dead_computers.update(status=ComputerStatus.DEAD)

        except Exception as e: 
            print(str(e))
        finally:
            time.sleep(10)