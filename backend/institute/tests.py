from django.core import mail
from django.test import override_settings
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from institute.models import AdmissionEnquiry, ContactMessage, Course


class InstituteAPITests(APITestCase):
    def setUp(self):
        self.course = Course.objects.create(
            title="Python Full Stack Development",
            slug="python-full-stack-development",
            code="CSC-PYFS",
            category="Web & Full Stack",
            duration="6 Months",
            level="Job Oriented",
            fee="24000.00",
            short_description="Build web apps with Python, Django, PostgreSQL, and React.",
            description="Complete full stack course.",
            highlights=["Live Lab", "Capstone Project"],
            syllabus=[{"module": "Module 1", "topics": ["Python", "Django"]}],
            career_roles=["Full Stack Developer"],
            is_featured=True,
            display_order=1,
        )

    def test_list_and_detail_courses(self):
        list_url = reverse("course-list")
        resp = self.client.get(list_url)
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertEqual(len(resp.data), 1)
        self.assertEqual(resp.data[0]["slug"], self.course.slug)

        detail_url = reverse("course-detail", kwargs={"slug": self.course.slug})
        detail_resp = self.client.get(detail_url)
        self.assertEqual(detail_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(detail_resp.data["title"], self.course.title)

    @override_settings(
        EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
        EMAIL_MODE="locmem",
    )
    def test_admission_enquiry_saves_and_sends_emails(self):
        url = reverse("admission-enquiry")
        payload = {
            "full_name": "Karthik Rajan",
            "email": "karthik@example.com",
            "phone": "9876543210",
            "course_id": self.course.id,
            "course_name": self.course.title,
            "preferred_batch": "Morning (8:00 AM - 11:00 AM)",
            "qualification": "B.Sc Computer Science",
            "message": "Please share weekend batch fee details.",
        }
        resp = self.client.post(url, payload, format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        self.assertTrue(resp.data["email_sent"])
        self.assertEqual(AdmissionEnquiry.objects.count(), 1)
        # 1 email to institute admin + 1 confirmation email to student
        self.assertEqual(len(mail.outbox), 2)
        self.assertIn("Karthik Rajan", mail.outbox[0].subject)
        self.assertIn("csccomputereducationudt@gmail.com", mail.outbox[0].to)
        self.assertIn("karthik@example.com", mail.outbox[1].to)

    @override_settings(
        EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
        EMAIL_MODE="locmem",
    )
    def test_admission_enquiry_with_stale_or_missing_course_id_succeeds(self):
        url = reverse("admission-enquiry")
        payload = {
            "full_name": "Meena Sundaram",
            "email": "meena@example.com",
            "phone": "9876501234",
            "course_id": 9999,
            "course_name": self.course.title,
            "preferred_batch": "",
            "qualification": "",
            "message": "",
        }
        resp = self.client.post(url, payload, format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        enquiry = AdmissionEnquiry.objects.get(id=resp.data["id"])
        self.assertEqual(enquiry.course, self.course)
        self.assertEqual(enquiry.preferred_batch, "Morning (8:00 AM - 11:00 AM)")

    @override_settings(
        EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
        EMAIL_MODE="locmem",
    )
    def test_contact_message_saves_and_sends_email(self):
        url = reverse("contact-message")
        payload = {
            "name": "Priya Dharshini",
            "email": "priya@example.com",
            "phone": "9123456789",
            "subject": "Corporate Training Query",
            "message": "Do you offer MS Excel training for corporate teams?",
        }
        resp = self.client.post(url, payload, format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        self.assertTrue(resp.data["email_sent"])
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(len(mail.outbox), 1)
