import json
from pathlib import Path
from django.db import migrations


def seed(apps, schema_editor):
    path = Path(__file__).resolve().parents[3] / "frontend/src/catalog-v3.json"
    document = json.loads(path.read_text(encoding="utf-8"))
    apps.get_model("learners", "Curriculum").objects.create(version=3, document=document)


class Migration(migrations.Migration):
    dependencies = [("learners", "0001_initial")]
    operations = [migrations.RunPython(seed, migrations.RunPython.noop)]
