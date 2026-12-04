from rest_framework import serializers
from .models import Course, AdmissionEnquiry, ContactMessage


class CourseSerializer(serializers.ModelSerializer):
    """Serializer for Course list and detail responses."""

    class Meta:
        model = Course
        fields = [
            "id",
            "title",
            "slug",
            "code",
            "category",
            "duration",
            "level",
            "fee",
            "short_description",
            "description",
            "eligibility",
            "certification",
            "highlights",
            "syllabus",
            "career_roles",
            "is_featured",
            "display_order",
        ]


class AdmissionEnquirySerializer(serializers.ModelSerializer):
    """Validates and creates AdmissionEnquiry submissions."""

    course_id = serializers.IntegerField(
        required=False,
        allow_null=True,
        write_only=True,
    )
    preferred_batch = serializers.CharField(
        max_length=60,
        required=False,
        allow_blank=True,
        default="Morning (8:00 AM - 11:00 AM)",
    )
    qualification = serializers.CharField(
        max_length=120,
        required=False,
        allow_blank=True,
        default="",
    )
    message = serializers.CharField(
        required=False,
        allow_blank=True,
        default="",
    )
    course_name = serializers.CharField(
        max_length=160,
        required=False,
        allow_blank=True,
    )

    class Meta:
        model = AdmissionEnquiry
        fields = [
            "id",
            "full_name",
            "email",
            "phone",
            "course_id",
            "course_name",
            "preferred_batch",
            "qualification",
            "message",
            "email_sent",
            "email_mode",
            "created_at",
        ]
        read_only_fields = ["id", "email_sent", "email_mode", "created_at"]

    def validate_phone(self, value):
        digits = "".join(ch for ch in value if ch.isdigit())
        if len(digits) < 10:
            raise serializers.ValidationError("Please enter a valid 10-digit phone number.")
        return value.strip()

    def validate(self, attrs):
        course_id = attrs.pop("course_id", None)
        course_name = (attrs.get("course_name") or "").strip()

        course = None
        if course_id:
            course = Course.objects.filter(id=course_id).first()
        if not course and course_name:
            course = Course.objects.filter(title__iexact=course_name).first()

        attrs["course"] = course
        if course and not course_name:
            attrs["course_name"] = course.title
        elif course_name:
            attrs["course_name"] = course_name
        else:
            raise serializers.ValidationError(
                {"course_name": "Please select or specify a course."}
            )

        batch = (attrs.get("preferred_batch") or "").strip()
        attrs["preferred_batch"] = batch or "Morning (8:00 AM - 11:00 AM)"
        return attrs


class ContactMessageSerializer(serializers.ModelSerializer):
    """Validates and creates ContactMessage submissions."""

    class Meta:
        model = ContactMessage
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "subject",
            "message",
            "email_sent",
            "email_mode",
            "created_at",
        ]
        read_only_fields = ["id", "email_sent", "email_mode", "created_at"]
