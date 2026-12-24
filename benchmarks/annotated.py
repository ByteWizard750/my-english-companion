"""CC BY 4.0 SpeechOcean762, OpenSLR 101. Local validation only, no extraction."""

import base64
import json
import os
import statistics
import sys
import tarfile


def run(path: str) -> None:
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    import django

    django.setup()
    from learners.maya.api import audio
    from rest_framework.exceptions import ValidationError

    with tarfile.open(path, "r:gz") as archive:

        def read(name: str) -> bytes:
            return archive.extractfile("speechocean762/" + name).read()

        ages = dict(line.split() for line in read("test/spk2age").decode().splitlines())
        examples = {}
        for line in read("test/utt2spk").decode().splitlines():
            key, who = line.split()
            if int(ages[who]) >= 18:
                examples.setdefault(who, key)
        labels = json.loads(read("resource/scores-detail.json"))
        differences = []
        durations = []
        for who, key in list(examples.items())[:20]:
            ratings = labels[key]["accuracy"]
            assert len(ratings) == 5
            differences.append(max(ratings) - min(ratings))
            wav = read(f"WAVE/SPEAKER{who}/{key}.WAV")
            try:
                _, ms = audio(base64.b64encode(wav).decode())
                durations.append(ms)
            except ValidationError:
                pass
        print(
            "n, accepted, ms range, median expert spread, unanimous",
            len(differences),
            len(durations),
            min(durations, default=None),
            max(durations, default=None),
            statistics.median(differences),
            differences.count(0),
        )


if __name__ == "__main__":
    run(sys.argv[1])
