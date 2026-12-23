
from django.core.management.base import BaseCommand, CommandError

from api.models import Computer, Command as APICommand


ENUM_SCRIPTS_POSIX = [
    'whoami',
    'cat /etc/passwd',
    'ls -la /etc/passwd /etc/shadow /etc/groups',
    'id',
    'ps aux',
    'sudo -l',
    'crontab -l',
    'netstat -tupln',
    'uname -a',
    'env',
]

ENUM_SCRIPTS_NT = [
    "whoami /all",
    "systeminfo",
    "net user",
    "ipconfig /all",
    "arp -a",
    "netstat -ano",
    "net share",
    "net localgroup",
]

class Command(BaseCommand):
    help = 'Queue enumeration commands for computers.'

    def add_arguments(self, parser):
        parser.add_argument(
            '--id',
            type=str,
            help='Target a specific computer UUID.',
        )

    def handle(self, *args, **options):
        computer_id = options['id']

        computers = Computer.objects.all()

        if computer_id:
            computers = computers.filter(id=computer_id)

            if not computers.exists():
                raise CommandError(
                    f'Computer with ID {computer_id} does not exist.'
                )
        
        commands = [
            APICommand(
                computer=computer,
                script=script,
            )
            for computer in computers.iterator()
            for script in (ENUM_SCRIPTS_NT if computer.plateform=='nt' else ENUM_SCRIPTS_POSIX)
        ]

        APICommand.objects.bulk_create(commands)

        self.stdout.write(
            self.style.SUCCESS(
                f'{len(commands)} commands successfully queued.'
            )
        )
