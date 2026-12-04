from django.db import models


class Course(models.Model):
    """Represents a computer training course offered by CSC Computer Eduaction."""

    CATEGORY_CHOICES = [
        ("Diploma & Office", "Diploma & Office"),
        ("Programming", "Programming"),
        ("Web & Full Stack", "Web & Full Stack"),
        ("Accounting & Tally", "Accounting & Tally"),
        ("Data & AI", "Data & AI"),
        ("Design & Multimedia", "Design & Multimedia"),
    ]

    LEVEL_CHOICES = [
        ("Beginner", "Beginner"),
        ("Intermediate", "Intermediate"),
        ("Advanced", "Advanced"),
        ("Job Oriented", "Job Oriented"),
    ]

    title = models.CharField(max_length=160)
    slug = models.SlugField(max_length=180, unique=True)
    code = models.CharField(max_length=32, blank=True, default="")
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    duration = models.CharField(max_length=60)
    level = models.CharField(max_length=30, choices=LEVEL_CHOICES, default="Beginner")
    fee = models.DecimalField(max_digits=10, decimal_places=2)
    short_description = models.CharField(max_length=260)
    description = models.TextField()
    eligibility = models.CharField(max_length=160, default="10th / 12th / Any Graduate")
    certification = models.CharField(
        max_length=160, default="ISO Certified CSC Diploma Certificate"
    )
    highlights = models.JSONField(default=list, blank=True)
    syllabus = models.JSONField(default=list, blank=True)
    career_roles = models.JSONField(default=list, blank=True)
    is_featured = models.BooleanField(default=False)
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return f"{self.title} ({self.duration})"


class AdmissionEnquiry(models.Model):
    """Stores student admission enquiries submitted from the website."""

    BATCH_CHOICES = [
        ("Morning (8:00 AM - 11:00 AM)", "Morning (8:00 AM - 11:00 AM)"),
        ("Afternoon (11:30 AM - 3:30 PM)", "Afternoon (11:30 AM - 3:30 PM)"),
        ("Evening (4:00 PM - 7:30 PM)", "Evening (4:00 PM - 7:30 PM)"),
        ("Weekend (Saturday & Sunday)", "Weekend (Saturday & Sunday)"),
    ]

    full_name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    course = models.ForeignKey(
        Course,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="enquiries",
    )
    course_name = models.CharField(max_length=160)
    preferred_batch = models.CharField(
        max_length=60,
        choices=BATCH_CHOICES,
        default="Morning (8:00 AM - 11:00 AM)",
    )
    qualification = models.CharField(max_length=120, blank=True, default="")
    message = models.TextField(blank=True, default="")
    email_sent = models.BooleanField(default=False)
    email_mode = models.CharField(max_length=20, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name_plural = "Admission Enquiries"

    def __str__(self):
        return f"{self.full_name} - {self.course_name} ({self.phone})"


class ContactMessage(models.Model):
    """Stores general inquiries submitted from the Contact Us page."""

    name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True, default="")
    subject = models.CharField(max_length=180)
    message = models.TextField()
    email_sent = models.BooleanField(default=False)
    email_mode = models.CharField(max_length=20, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} - {self.subject}"
