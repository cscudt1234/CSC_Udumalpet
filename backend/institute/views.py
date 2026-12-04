from django.conf import settings
from django.db import connection
from django.db.models import Q
from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .email_service import send_admission_enquiry_emails, send_contact_message_email
from .models import AdmissionEnquiry, ContactMessage, Course
from .serializers import (
    AdmissionEnquirySerializer,
    ContactMessageSerializer,
    CourseSerializer,
)


@api_view(["GET"])
def health_check(request):
    """Verify API and PostgreSQL database connectivity."""
    db_engine = settings.DATABASES["default"]["ENGINE"]
    with connection.cursor() as cursor:
        cursor.execute("SELECT 1;")
        cursor.fetchone()
    return Response(
        {
            "status": "ok",
            "database_engine": db_engine,
            "email_mode": getattr(settings, "EMAIL_MODE", "file"),
        }
    )


class CourseListView(generics.ListAPIView):
    """List courses with optional category, search, and featured filters."""

    serializer_class = CourseSerializer

    def get_queryset(self):
        queryset = Course.objects.all()
        category = self.request.query_params.get("category", "").strip()
        search = self.request.query_params.get("search", "").strip()
        featured = self.request.query_params.get("featured", "").strip().lower()

        if category and category.lower() != "all":
            queryset = queryset.filter(category__iexact=category)
        if featured in ("true", "1", "yes"):
            queryset = queryset.filter(is_featured=True)
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search)
                | Q(short_description__icontains=search)
                | Q(category__icontains=search)
                | Q(code__icontains=search)
            )
        return queryset


class CourseDetailView(generics.RetrieveAPIView):
    """Retrieve full details for a single course by slug."""

    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    lookup_field = "slug"


class AdmissionEnquiryCreateView(generics.CreateAPIView):
    """Save an admission enquiry to PostgreSQL and send notification emails."""

    queryset = AdmissionEnquiry.objects.all()
    serializer_class = AdmissionEnquirySerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        enquiry = serializer.save()

        email_sent, email_mode, email_error = send_admission_enquiry_emails(enquiry)
        enquiry.email_sent = email_sent
        enquiry.email_mode = email_mode
        enquiry.save(update_fields=["email_sent", "email_mode"])

        response_data = self.get_serializer(enquiry).data
        response_data["reference_code"] = f"CSC-ADM-{enquiry.id:04d}"
        if email_mode == "file":
            response_data["message_status"] = (
                "Enquiry saved locally. Add your Google App Password to EMAIL_HOST_PASSWORD in backend/.env to deliver to Gmail."
            )
        elif email_sent:
            response_data["message_status"] = (
                "Admission enquiry submitted and email sent to CSC Institute & your email!"
            )
        else:
            response_data["message_status"] = (
                f"Enquiry saved, but email delivery failed: {email_error}"
                if settings.DEBUG and email_error
                else "Admission enquiry saved. Email delivery could not be completed right now."
            )
        if settings.DEBUG and email_error:
            response_data["email_error"] = email_error
        return Response(response_data, status=status.HTTP_201_CREATED)


class ContactMessageCreateView(generics.CreateAPIView):
    """Save a contact page message to PostgreSQL and send notification email."""

    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        contact = serializer.save()

        email_sent, email_mode, email_error = send_contact_message_email(contact)
        contact.email_sent = email_sent
        contact.email_mode = email_mode
        contact.save(update_fields=["email_sent", "email_mode"])

        response_data = self.get_serializer(contact).data
        if email_mode == "file":
            response_data["message_status"] = (
                "Message saved locally. Add EMAIL_HOST_PASSWORD in backend/.env to send live Gmail."
            )
        elif email_sent:
            response_data["message_status"] = (
                "Message received! We have emailed our team and will reply soon."
            )
        else:
            response_data["message_status"] = (
                f"Message saved, but email failed: {email_error}"
                if settings.DEBUG and email_error
                else "Message saved! Our team will review it shortly."
            )
        return Response(response_data, status=status.HTTP_201_CREATED)
