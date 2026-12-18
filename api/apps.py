from django.apps import AppConfig
import threading


monitor_started = False
lock = threading.Lock()



class ApiConfig(AppConfig):
    name = 'api'

    def ready(self):
        global monitor_started
        with lock:
            if monitor_started:
                return
            monitor_started = True
        try:
            from api.monitor import start_monitor
            
            thread = threading.Thread(
                target=start_monitor,
                daemon=True,

            )
            thread.start()
        except:
            pass