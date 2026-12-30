from html import escape
from app.core.config import settings


def build_rsvp_confirmation_html(
    guest_name: str,
    household_name: str,
    attending_count: int,
    events: list[str],
    transport_needed: bool,
) -> str:
    events_label = ", ".join(e.replace("_", " ") for e in events) if events else "Burial & Funeral Service"

    transport_line = (
        "<tr><td style='padding:6px 0;color:#6b7280;'>Transport</td>"
        "<td style='padding:6px 0;text-align:right;color:#14213d;'>Requested</td></tr>"
        if transport_needed
        else ""
    )

    return f"""
    <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #f6f2e9; padding: 32px 24px; color: #14213d;">
      <div style="text-align: center; margin-bottom: 24px;">
        <div style="display: inline-block; width: 56px; height: 56px; background: #14213d; color: #b8912f; border-radius: 14px; line-height: 56px; font-size: 22px; font-weight: 600;">AB</div>
        <p style="font-size: 10px; letter-spacing: 3px; color: #b8912f; margin: 12px 0 4px; text-transform: uppercase;">In Loving Memory</p>
        <h1 style="font-size: 28px; margin: 0; font-weight: 600;">Aunty Bee</h1>
        <p style="color: #6b7280; font-size: 13px; margin: 4px 0;">Madam Beatrice Bortrabi Borley · 1930 — 2026</p>
      </div>

      <div style="background: white; border-radius: 16px; padding: 28px 24px; border: 1px solid rgba(20,33,61,0.08);">
        <p style="font-size: 11px; letter-spacing: 2px; color: #b8912f; text-transform: uppercase; margin: 0 0 6px;">RSVP Confirmation</p>
        <h2 style="font-size: 22px; margin: 0 0 8px; font-weight: 600;">Thank you, {escape(guest_name)}</h2>
        <p style="color: #4b5563; font-size: 14px; line-height: 1.6; margin: 0 0 20px;">
          Your RSVP has been received. The family is grateful for your support.
        </p>

        <table style="width: 100%; border-top: 1px solid #ece6d8; border-bottom: 1px solid #ece6d8; padding: 8px 0;">
          <tr><td style="padding:6px 0;color:#6b7280;">Household</td>
              <td style="padding:6px 0;text-align:right;color:#14213d;">{escape(household_name)}</td></tr>
          <tr><td style="padding:6px 0;color:#6b7280;">Attending</td>
              <td style="padding:6px 0;text-align:right;color:#14213d;">{attending_count}</td></tr>
          <tr><td style="padding:6px 0;color:#6b7280;">Service</td>
              <td style="padding:6px 0;text-align:right;color:#14213d;">{escape(events_label)}</td></tr>
          {transport_line}
        </table>

        <h3 style="font-size: 16px; margin: 24px 0 8px; font-weight: 600;">Service details</h3>
        <p style="color: #4b5563; font-size: 14px; line-height: 1.6; margin: 0;">
          <strong>Burial & Funeral Service</strong><br/>
          Friday, 29 January 2027 · 9:00 AM<br/>
          PCG Zimmermann Memorial, Nungua<br/>
          <span style="color: #6b7280;">Dress code: Black & White · No wake keeping</span>
        </p>

        <p style="color: #4b5563; font-size: 14px; line-height: 1.6; margin: 16px 0 0;">
          <strong>Thanksgiving Service</strong><br/>
          Sunday, 31 January 2027<br/>
          <span style="color: #6b7280;">Dress code: All White</span>
        </p>

        <div style="margin-top: 24px; text-align: center;">
          <a href="{settings.frontend_url}/service" style="display: inline-block; background: #14213d; color: #f6f2e9; padding: 12px 24px; border-radius: 12px; text-decoration: none; font-size: 14px; font-weight: 500;">View service details</a>
        </div>
      </div>

      <p style="text-align: center; color: #9ca3af; font-size: 11px; font-style: italic; margin: 24px 0 0;">
        “A life well lived, a legacy that will forever remain.”
      </p>
    </div>
    """


def send_rsvp_confirmation(
    to_email: str,
    guest_name: str,
    household_name: str,
    attending_count: int,
    events: list[str],
    transport_needed: bool,
) -> tuple[bool, str | None]:
    """Send the RSVP confirmation via Resend. Returns (ok, error)."""
    if not settings.resend_api_key:
        return False, "Email not configured (missing RESEND_API_KEY)"

    try:
        import resend
        resend.api_key = settings.resend_api_key

        html = build_rsvp_confirmation_html(
            guest_name=guest_name,
            household_name=household_name,
            attending_count=attending_count,
            events=events,
            transport_needed=transport_needed,
        )

        resend.Emails.send({
            "from": settings.email_from,
            "to": [to_email],
            "subject": "RSVP confirmed — Aunty Bee Memorial",
            "html": html,
        })
        return True, None
    except Exception as e:
        return False, str(e)
