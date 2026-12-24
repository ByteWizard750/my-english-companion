"""Extend only unpopulated lesson slots. Reapplying must not alter historical IDs."""
import json
from pathlib import Path
from django.db import migrations


def add_home(apps, schema_editor):
    record = apps.get_model("learners", "Curriculum").objects.get(version=4)
    file = Path(__file__).resolve().parents[3] / "frontend/src/home-v4.json"
    extra = json.loads(file.read_text(encoding="utf-8"))
    lessons = record.document["lessons"]
    for key, content in extra.items():
        if key in lessons and lessons[key] != content:
            raise ValueError("Cannot change published activity definitions in place")
        lessons[key] = content
    record.save(update_fields=["document"])


class Migration(migrations.Migration):
    dependencies = [("learners", "0003_academy")]
    operations = [migrations.RunPython(add_home, migrations.RunPython.noop)]
