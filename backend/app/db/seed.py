from datetime import datetime, timezone

from app.core.config import settings
from app.core.security import hash_code
from app.db.session import SessionLocal
from app.models.access_code import AccessCode
from app.models.announcer import Announcer
from app.models.biography import BiographyEntry
from app.models.service_event import ServiceEvent
from app.models.tribute import Tribute
from app.models.photo import Photo
from pathlib import Path


def run_seed() -> None:
    db = SessionLocal()
    try:
        # --- Access codes ---
        if db.query(AccessCode).count() == 0:
            db.add(AccessCode(
                code_hash=hash_code(settings.admin_bootstrap_code),
                label="Bootstrap admin",
                role="admin",
            ))
            db.add(AccessCode(code_hash=hash_code("FAMILY-2027"), label="Family", role="family"))
            db.add(AccessCode(code_hash=hash_code("CHURCH-2027"), label="Church", role="guest"))
            db.add(AccessCode(code_hash=hash_code("GUEST-2027"), label="General", role="guest",
                              max_uses=500))
            db.commit()

        # --- Service events ---
        if db.query(ServiceEvent).count() == 0:
            db.add_all([
                ServiceEvent(
                    title="Laying in State",
                    type="laying_in_state",
                    start_at=datetime(2027, 1, 28, 9, 0, tzinfo=timezone.utc),
                    venue_name="PCG Zimmermann Memorial, Nungua",
                    address="Nungua, Accra, Ghana",
                    dress_code="Black & White",
                    notes="No wake keeping.",
                    is_no_wake_keeping=True,
                    order=1,
                ),
                ServiceEvent(
                    title="Burial & Funeral Service",
                    type="burial",
                    start_at=datetime(2027, 1, 29, 9, 0, tzinfo=timezone.utc),
                    venue_name="PCG Zimmermann Memorial, Nungua",
                    address="Nungua, Accra, Ghana",
                    dress_code="Black & White",
                    order=2,
                ),
                ServiceEvent(
                    title="Thanksgiving Service",
                    type="thanksgiving",
                    start_at=datetime(2027, 1, 31, 9, 0, tzinfo=timezone.utc),
                    venue_name="PCG Zimmermann Memorial, Nungua",
                    address="Nungua, Accra, Ghana",
                    dress_code="All White",
                    order=3,
                ),
            ])
            db.commit()

        # --- Biography timeline ---
        if db.query(BiographyEntry).count() == 0:
            db.add_all([
                BiographyEntry(year="1930", title="Birth", order=1,
                               body="Born to Madam Don Borkai of Nii Bortey We (Agblowu family) and Mr. Bortrabi Oko Badu of Nii Borkwei We (Tsetsrenya We), both of blessed memory. Raised in faith, discipline, and love in Nungua."),
                BiographyEntry(year="1930s", title="Early Trading", order=2,
                               body="Entered trading early alongside her mother. As the last born, she could not attend school and learned the ways of trade from an early age."),
                BiographyEntry(year="Marriage", title="Family", order=3,
                               body="Married Mr. Borketey Mensah Handsome (of blessed memory). Blessed with six children, 23 grandchildren, and 36 great-grandchildren. Together with her mother-in-law Pletu Akweley (Akpee), she smoked fish and traded in the Volta Region."),
                BiographyEntry(year="Later years", title="Service to the Community", order=4,
                               body="Joined the Gbonyohedzuloi, elderly women who volunteered in the service of undertaking. Eventually headed the group and was widely respected as an opinion leader in Nungua."),
                BiographyEntry(year="Later years", title="Later Trading", order=5,
                               body="Traded in sorrya, jewelry, kenkey, rice, and charcoal across Jejeti, Kankan, Kwaben, Insuten, Osino and beyond. Known affectionately as Dede Grushie."),
                BiographyEntry(year="2015", title="Long Service Award", order=6,
                               body="On 24th May 2015, honoured with a long service award by the Presbyterian Church in recognition of her active and faithful service in the Women's Fellowship."),
                BiographyEntry(year="2026", title="Called to Glory", order=7,
                               body="Called to glory on 6th December 2026 at the blessed age of 96 years."),
            ])
            db.commit()

        # --- Tributes ---
        if db.query(Tribute).count() == 0:
            db.add_all([
                Tribute(
                    author_group="children", order=1,
                    title="Tribute by Children",
                    scripture_ref="Proverbs 31:28 (KJV)",
                    scripture_text="Her children arise up, and call her blessed.",
                    body=(
                        "Auntie Bee, how do we say goodbye to the one who was there before we could say anything at all? "
                        "You were our first teacher, our protector, and our provider. You showed us what strength looks like — "
                        "not only in what you said, but in how you lived each day. "
                        "Smoked fish, maize, sorya, jewelry, kenkey, rice, charcoal: if honest work could be found in it, "
                        "you were willing to do it. You worked with dignity and determination, and we remain proud of you still. "
                        "Maa, you served God, you served your family, and you served your town. "
                        "Rest in perfect peace."
                    ),
                ),
                Tribute(
                    author_group="grandchildren", order=2,
                    title="Tribute by Grandchildren",
                    scripture_ref="Proverbs 17:6 (KJV)",
                    scripture_text="Children's children are the crown of old men; and the glory of children are their fathers.",
                    body=(
                        "Dear Bee, you were the root of our family, and all of us grew in your shade. "
                        "You lived ninety-six years and did not waste them. You taught us that a good name is earned by how we treat people. "
                        "When families in Nungua were grieving, you went to them with dignity and compassion. "
                        "You planted the spirit of trading in us while we were still young. You showed us faith that lasts. "
                        "We promise to honour you with our lives. Rest now in the peace of the Lord."
                    ),
                ),
                Tribute(
                    author_group="church", order=3, published=False,
                    title="Tribute by the Church",
                    scripture_ref="Revelation 14:13 (KJV)",
                    scripture_text="Blessed are the dead which die in the Lord ... that they may rest from their labours; and their works do follow them.",
                    body="[Church tribute to be provided by the Presbyterian Church, Nungua.]",
                ),
                Tribute(
                    author_group="womens_fellowship", order=4, published=False,
                    title="Tribute by the Women's Fellowship",
                    scripture_ref="Proverbs 31:30 (KJV)",
                    scripture_text="Favour is deceitful, and beauty is vain: but a woman that feareth the Lord, she shall be praised.",
                    body="[Women's Fellowship tribute to be provided.]",
                ),
            ])
            db.commit()

        # --- Announcers (sample; full list can be imported via admin) ---
        if db.query(Announcer).count() == 0:
            sample = [
                ("Wor-Lumor Konor Nuumo Borketey Laweh Tsuru XXXIII", "Gborbu Wulomo-Shitse and Overlord of Ga-Adanme state", "chief_mourner"),
                ("Nii Fiotse Bortei", "Borkwei We Akutsotse", "chief_mourner"),
                ("Nii Bortieh Otsedzen Ashong I", "Borkwei We Dzasetse", "chief_mourner"),
                ("Naa Borteyel Animkubi I", "Borkwei We Manye", "chief_mourner"),
                ("Nii Borketey Tsetserenya II", "Kpeteehu Mantse", "chief_mourner"),
                ("Nii Bortey Klan I", "Klangon Mantse", "chief_mourner"),
                ("Osaberima Nii Agyeman Kakaado III", "Blekese Mantse", "chief_mourner"),
                ("Nii Tetteh Kaklaku Gbongee VI", "Santeo Mantse", "chief_mourner"),
                ("Nii Bortey Okpelen Dzalesane II", "Nungua Oblantai Amantse", "chief_mourner"),
            ]
            for i, (name, title, role) in enumerate(sample, start=1):
                db.add(Announcer(name=name, title=title, role=role, order=i))
            db.commit()

        # --- Seed photos from app/static/{children,family,gallery} ---
        if db.query(Photo).count() == 0:
            base = Path(__file__).resolve().parent.parent / "static"
            order = 1
            for album, sub in [("children", "children"), ("family", "family"), ("public", "gallery")]:
                folder = base / sub
                if not folder.exists():
                    continue
                for f in sorted(folder.glob("*.webp")):
                    url = f"/static/{sub}/{f.name}"
                    db.add(Photo(
                        url=url,
                        thumb_url=url,
                        caption=f.stem.replace("-", " ").title(),
                        album=album,
                        approved=True,
                        order=order,
                    ))
                    order += 1
            db.commit()
    finally:
        db.close()