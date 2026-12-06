import hashlib
from django.db import migrations
from django.db.models import Q

def backfill_sha(apps, schema_editor):
    Banner = apps.get_model("mapa", "Banner")   # historical model, not the live import

    pending = (
        Banner.objects
        .filter(imagem_blob__isnull=False)
        .filter(Q(imagem_sha256__isnull=True) | Q(imagem_sha256=""))
    )
    for b in pending.iterator(chunk_size=50):   # blobs are big, so don't load them all at once
        b.imagem_sha256 = hashlib.sha256(bytes(b.imagem_blob)).hexdigest()
        b.save(update_fields=["imagem_sha256"])


class Migration(migrations.Migration):

    dependencies = [
        ('mapa', '0024_banner_priority'),
    ]

    operations = [
        migrations.RunPython(backfill_sha, migrations.RunPython.noop),
    ]