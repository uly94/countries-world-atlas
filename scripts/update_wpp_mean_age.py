#!/usr/bin/env python3
"""Build a compact mean-age JSON from the official UN WPP 2024 single-age CSV."""

from __future__ import annotations

import csv
import gzip
import json
import os
import tempfile
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

SOURCE_URL = (
    "https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/"
    "CSV_FILES/WPP2024_PopulationBySingleAgeSex_Medium_2024-2100.csv.gz"
)
TARGET_YEAR = "2026"
OUTPUT = Path("data/wpp_mean_age_2026.json")


def main() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(
        SOURCE_URL,
        headers={
            "User-Agent": "WorldStatesAtlas/1.0 (WPP 2024 mean-age dataset builder)",
            "Accept": "application/gzip, application/octet-stream, */*",
        },
    )

    fd, temporary_name = tempfile.mkstemp(suffix=".csv.gz")
    os.close(fd)
    temporary = Path(temporary_name)
    try:
        print("Downloading official UN WPP 2024 single-age population file…", flush=True)
        with urllib.request.urlopen(request, timeout=240) as response, temporary.open("wb") as out:
            if response.status != 200:
                raise RuntimeError(f"UN WPP download failed: HTTP {response.status}")
            while True:
                chunk = response.read(1024 * 1024)
                if not chunk:
                    break
                out.write(chunk)

        sums: dict[str, list[float]] = {}
        print(f"Calculating weighted mean age for {TARGET_YEAR}…", flush=True)
        with gzip.open(temporary, "rt", encoding="utf-8-sig", newline="") as handle:
            reader = csv.DictReader(handle)
            if not reader.fieldnames:
                raise RuntimeError("The UN CSV has no header")
            fields = {name.strip().lower(): name for name in reader.fieldnames}
            required = ["iso3_code", "time", "agegrpstart", "poptotal"]
            missing = [field for field in required if field not in fields]
            if missing:
                raise RuntimeError(f"Unexpected UN CSV schema; missing: {', '.join(missing)}")

            for row in reader:
                if (row.get(fields["time"]) or "").strip() != TARGET_YEAR:
                    continue
                code = (row.get(fields["iso3_code"]) or "").strip().upper()
                if not code:
                    continue
                loc_type = fields.get("loctypename")
                if loc_type:
                    loc_type_value = (row.get(loc_type) or "").strip().lower()
                    if loc_type_value and loc_type_value not in {"country/area", "country", "area"}:
                        continue
                try:
                    age = float((row.get(fields["agegrpstart"]) or "").strip())
                    population = float((row.get(fields["poptotal"]) or "").strip())
                except (TypeError, ValueError):
                    continue
                if population <= 0 or age < 0:
                    continue
                # The last open-ended WPP category is 100+; it is represented as 100,
                # consistently with the site's current single-age calculation.
                age = min(age, 100.0)
                aggregate = sums.setdefault(code, [0.0, 0.0])
                aggregate[0] += age * population
                aggregate[1] += population

        ages = {
            code: round(weighted / total, 4)
            for code, (weighted, total) in sums.items()
            if total > 0
        }
        if len(ages) < 150:
            raise RuntimeError(
                f"Only {len(ages)} ISO-3 locations were processed; refusing to publish an incomplete file"
            )

        payload = {
            "year": int(TARGET_YEAR),
            "variant": "Medium",
            "source": "United Nations, Department of Economic and Social Affairs, Population Division, World Population Prospects 2024",
            "source_url": SOURCE_URL,
            "method": "Weighted arithmetic mean of single-year age groups using PopTotal; the 100+ group is represented at age 100.",
            "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "count": len(ages),
            "ages": ages,
        }
        temp_output = OUTPUT.with_suffix(".json.tmp")
        temp_output.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
        temp_output.replace(OUTPUT)
        print(f"Wrote {OUTPUT} with {len(ages)} ISO-3 locations.", flush=True)
    finally:
        temporary.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
