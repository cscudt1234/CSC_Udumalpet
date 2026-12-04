"""Email notification helpers for Admission Enquiries and Contact Us messages."""
import logging
from django.conf import settings
from django.core.mail import EmailMultiAlternatives
from django.utils.html import escape

logger = logging.getLogger(__name__)


def send_admission_enquiry_emails(enquiry) -> tuple[bool, str, str]:
    """
    Sends an admission enquiry notification to the institute admin email and an
    acknowledgement email to the student.

    Returns (email_sent: bool, email_mode: str, error_detail: str).
    """
    mode = getattr(settings, "EMAIL_MODE", "file")
    raw_admin = getattr(
        settings, "INSTITUTE_ADMIN_EMAIL", "csccomputereducationudt@gmail.com"
    )
    admin_recipients = [e.strip() for e in raw_admin.split(",") if e.strip()] or [
        "csccomputereducationudt@gmail.com"
    ]
    from_email = getattr(
        settings,
        "DEFAULT_FROM_EMAIL",
        "CSC Computer Education <csccomputereducationudt@gmail.com>",
    )

    ref_code = f"CSC-ADM-{enquiry.id:04d}"
    admin_subject = f"New Admission Enquiry [{ref_code}]: {enquiry.full_name} - {enquiry.course_name}"

    plain_body = (
        f"New Admission Enquiry Received ({ref_code})\n"
        f"{'=' * 48}\n"
        f"Student Name     : {enquiry.full_name}\n"
        f"Email            : {enquiry.email}\n"
        f"Phone            : {enquiry.phone}\n"
        f"Interested Course: {enquiry.course_name}\n"
        f"Preferred Batch  : {enquiry.preferred_batch}\n"
        f"Qualification    : {enquiry.qualification or 'Not specified'}\n"
        f"Message          : {enquiry.message or 'No additional message'}\n"
    )

    html_body = f"""
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #dbeafe; border-radius: 12px; overflow: hidden; background: #ffffff;">
      <div style="background: linear-gradient(135deg, #0a2463, #1d6ff2); color: #ffffff; padding: 24px 28px;">
        <h2 style="margin: 0; font-size: 20px;">CSC Computer Eduaction</h2>
        <p style="margin: 6px 0 0; opacity: 0.9; font-size: 14px;">New Admission Enquiry &bull; Reference {escape(ref_code)}</p>
      </div>
      <div style="padding: 24px 28px; color: #1e293b;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #64748b; width: 160px;">Student Name</td><td style="padding: 8px 0; font-weight: 600;">{escape(enquiry.full_name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Email Address</td><td style="padding: 8px 0;">{escape(enquiry.email)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Phone Number</td><td style="padding: 8px 0; font-weight: 600; color: #0b4fd6;">{escape(enquiry.phone)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Selected Course</td><td style="padding: 8px 0; font-weight: 600;">{escape(enquiry.course_name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Preferred Batch</td><td style="padding: 8px 0;">{escape(enquiry.preferred_batch)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Qualification</td><td style="padding: 8px 0;">{escape(enquiry.qualification or 'Not specified')}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 14px; background: #f0f6ff; border-left: 4px solid #1d6ff2; border-radius: 6px;">
          <strong style="font-size: 13px; color: #0a2463;">Student Message:</strong>
          <p style="margin: 6px 0 0; font-size: 14px; color: #334155;">{escape(enquiry.message or 'No additional message provided.')}</p>
        </div>
      </div>
    </div>
    """

    student_subject = f"Admission Enquiry Confirmed ({ref_code}) - CSC Computer Eduaction"
    student_plain = (
        f"Dear {enquiry.full_name},\n\n"
        f"Thank you for contacting CSC Computer Eduaction!\n"
        f"We have received your admission enquiry ({ref_code}) for {enquiry.course_name}.\n"
        f"Preferred Batch: {enquiry.preferred_batch}\n\n"
        f"Our academic counselor will contact you shortly on {enquiry.phone} with course details, "
        f"batch schedule, and free demo class timings.\n\n"
        f"Warm regards,\n"
        f"Admissions Team\n"
        f"CSC Computer Eduaction"
    )
    student_html = f"""
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #dbeafe; border-radius: 12px; overflow: hidden; background: #ffffff;">
      <div style="background: linear-gradient(135deg, #0a2463, #1d6ff2); color: #ffffff; padding: 24px 28px;">
        <h2 style="margin: 0; font-size: 20px;">Thank You for Your Enquiry!</h2>
        <p style="margin: 6px 0 0; opacity: 0.9; font-size: 14px;">CSC Computer Eduaction &bull; {escape(ref_code)}</p>
      </div>
      <div style="padding: 24px 28px; color: #1e293b; font-size: 15px; line-height: 1.6;">
        <p>Dear <strong>{escape(enquiry.full_name)}</strong>,</p>
        <p>We have received your admission enquiry for <strong>{escape(enquiry.course_name)}</strong> ({escape(enquiry.preferred_batch)}).</p>
        <p>Our academic counselor will reach out to you shortly at <strong>{escape(enquiry.phone)}</strong> to share syllabus details, scholarship/installment options, and free lab demo timings.</p>
        <p style="margin-top: 20px; color: #475569;">Warm regards,<br/><strong>Admissions Team</strong><br/>CSC Computer Eduaction</p>
      </div>
    </div>
    """

    try:
        admin_msg = EmailMultiAlternatives(
            subject=admin_subject,
            body=plain_body,
            from_email=from_email,
            to=admin_recipients,
            reply_to=[enquiry.email],
        )
        admin_msg.attach_alternative(html_body, "text/html")
        admin_msg.send(fail_silently=False)

        student_msg = EmailMultiAlternatives(
            subject=student_subject,
            body=student_plain,
            from_email=from_email,
            to=[enquiry.email],
        )
        student_msg.attach_alternative(student_html, "text/html")
        student_msg.send(fail_silently=False)
        return (mode != "file"), mode, ""
    except Exception as exc:
        logger.exception("Failed to send admission enquiry email: %s", exc)
        return False, mode, str(exc)


def send_contact_message_email(contact) -> tuple[bool, str, str]:
    """Sends a contact page submission to the institute admin email."""
    mode = getattr(settings, "EMAIL_MODE", "file")
    raw_admin = getattr(
        settings, "INSTITUTE_ADMIN_EMAIL", "csccomputereducationudt@gmail.com"
    )
    admin_recipients = [e.strip() for e in raw_admin.split(",") if e.strip()] or [
        "csccomputereducationudt@gmail.com"
    ]
    from_email = getattr(
        settings,
        "DEFAULT_FROM_EMAIL",
        "CSC Computer Education <csccomputereducationudt@gmail.com>",
    )

    subject = f"Website Contact Message: {contact.subject} ({contact.name})"
    plain_body = (
        f"Contact Message from {contact.name}\n"
        f"Email  : {contact.email}\n"
        f"Phone  : {contact.phone or 'Not provided'}\n"
        f"Subject: {contact.subject}\n\n"
        f"Message:\n{contact.message}\n"
    )
    html_body = f"""
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #dbeafe; border-radius: 12px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #0a2463, #1d6ff2); color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px;">CSC Institute - Contact Us Submission</h2>
      </div>
      <div style="padding: 20px 24px; color: #1e293b; font-size: 14px;">
        <p><strong>Name:</strong> {escape(contact.name)}</p>
        <p><strong>Email:</strong> {escape(contact.email)}</p>
        <p><strong>Phone:</strong> {escape(contact.phone or 'Not provided')}</p>
        <p><strong>Subject:</strong> {escape(contact.subject)}</p>
        <div style="margin-top: 12px; padding: 12px; background: #f0f6ff; border-radius: 8px;">
          {escape(contact.message)}
        </div>
      </div>
    </div>
    """

    try:
        msg = EmailMultiAlternatives(
            subject=subject,
            body=plain_body,
            from_email=from_email,
            to=admin_recipients,
            reply_to=[contact.email],
        )
        msg.attach_alternative(html_body, "text/html")
        msg.send(fail_silently=False)
        return (mode != "file"), mode, ""
    except Exception as exc:
        logger.exception("Failed to send contact email: %s", exc)
        return False, mode, str(exc)
