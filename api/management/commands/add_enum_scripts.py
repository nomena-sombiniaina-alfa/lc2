
from django.core.management.base import BaseCommand, CommandError

from api.models import Computer, Command as APICommand


ENUMERATION_SCRIPTS = [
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
            for script in ENUMERATION_SCRIPTS
        ]

        APICommand.objects.bulk_create(commands)

        self.stdout.write(
            self.style.SUCCESS(
                f'{len(commands)} commands successfully queued.'
            )
        )
