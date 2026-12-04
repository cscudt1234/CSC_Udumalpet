from django.conf import settings
from django.core.mail import send_mail
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Verify Gmail SMTP settings by sending a test email to INSTITUTE_ADMIN_EMAIL."

    def handle(self, *args, **options):
        mode = getattr(settings, "EMAIL_MODE", "file")
        if mode != "smtp":
            self.stderr.write(
                self.style.WARNING(
                    "EMAIL_MODE is currently 'file' because EMAIL_HOST_USER or "
                    "EMAIL_HOST_PASSWORD is empty in backend/.env.\n"
                    "Paste your 16-character Google App Password into EMAIL_HOST_PASSWORD "
                    "in backend/.env and run this command again."
                )
            )
            return

        recipient = settings.INSTITUTE_ADMIN_EMAIL
        self.stdout.write(
            f"Sending test email via {settings.EMAIL_HOST}:{settings.EMAIL_PORT} "
            f"from {settings.EMAIL_HOST_USER} to {recipient}..."
        )
        try:
            send_mail(
                subject="CSC Computer Education - SMTP Test Email",
                message="Success! Your Django backend is now sending live Gmail notifications.",
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[recipient],
                fail_silently=False,
            )
            self.stdout.write(
                self.style.SUCCESS(f"Test email sent successfully to {recipient}!")
            )
        except Exception as exc:
            self.stderr.write(self.style.ERROR(f"SMTP error: {exc}"))
