from django.contrib import admin
from .models import AdmissionEnquiry, ContactMessage, Course


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ("title", "code", "category", "duration", "fee", "is_featured")
    list_filter = ("category", "level", "is_featured")
    search_fields = ("title", "code", "short_description")
    prepopulated_fields = {"slug": ("title",)}


@admin.register(AdmissionEnquiry)
class AdmissionEnquiryAdmin(admin.ModelAdmin):
    list_display = (
        "full_name",
        "phone",
        "email",
        "course_name",
        "preferred_batch",
        "email_sent",
        "created_at",
    )
    list_filter = ("preferred_batch", "email_sent", "created_at")
    search_fields = ("full_name", "email", "phone", "course_name")
    readonly_fields = ("created_at",)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "subject", "email_sent", "created_at")
    list_filter = ("email_sent", "created_at")
    search_fields = ("name", "email", "subject", "message")
    readonly_fields = ("created_at",)
