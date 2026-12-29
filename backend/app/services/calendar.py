from datetime import datetime


def build_ics(events: list[dict]) -> str:
    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//AuntyBeeMemorial//EN",
        "CALSCALE:GREGORIAN",
    ]
    for ev in events:
        start = ev["start_at"].strftime("%Y%m%dT%H%M%SZ")
        end = (ev.get("end_at") or ev["start_at"]).strftime("%Y%m%dT%H%M%SZ")
        lines += [
            "BEGIN:VEVENT",
            f"UID:{ev['id']}@auntybee.memorial",
            f"DTSTAMP:{datetime.utcnow().strftime('%Y%m%dT%H%M%SZ')}",
            f"DTSTART:{start}",
            f"DTEND:{end}",
            f"SUMMARY:{ev['title']}",
            f"LOCATION:{ev['venue_name']}",
            "END:VEVENT",
        ]
    lines.append("END:VCALENDAR")
    return "\r\n".join(lines)