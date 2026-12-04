from django.urls import path
from .views import (
    AdmissionEnquiryCreateView,
    ContactMessageCreateView,
    CourseDetailView,
    CourseListView,
    health_check,
)

urlpatterns = [
    path("health/", health_check, name="health-check"),
    path("courses/", CourseListView.as_view(), name="course-list"),
    path("courses/<slug:slug>/", CourseDetailView.as_view(), name="course-detail"),
    path("enquiries/", AdmissionEnquiryCreateView.as_view(), name="admission-enquiry"),
    path("contact/", ContactMessageCreateView.as_view(), name="contact-message"),
]
