import json
import os
import re
import time
from datetime import datetime
from typing import Any

from airtable import Airtable
from dotenv import load_dotenv


def find_latest_file(prefix, patterns):
    latest_date = None
    latest_file = None
    for filename in os.listdir("source"):
        for pattern, date_format in patterns:
            match = re.match(pattern, filename)
            if match and match.group(1) == prefix:
                if date_format == "mdy":
                    _, mm, dd, yyyy = match.groups()
                else:
                    _, yyyy, mm, dd = match.groups()
                try:
                    file_date = datetime(int(yyyy), int(mm), int(dd))
                    if latest_date is None or file_date > latest_date:
                        latest_date = file_date
                        latest_file = filename
                except ValueError:
                    continue
    return os.path.join("source", latest_file) if latest_file else None


def main():
    load_dotenv()
    start_time = datetime.now()

    source_dir = "source"
    patterns = [
        (r"^(sese)-(\d{2})-(\d{2})-(\d{4})\.json$", "mdy"),
    ]
    file_path = find_latest_file("sese", patterns)

    if file_path is None:
        print(f"No sese-MM-DD-YYYY.json file found in {source_dir}/")
        return

    print(f"Using SESE file: {file_path}")

    base_id = os.getenv("AIRTABLE_BASE_SESE", "")
    table_name = os.getenv("SESE_TABLE_NAME", "SESE errors")

    api_key = os.getenv("AIRTABLE_TOKEN", "")

    airtable = Airtable(base_id, table_name, api_key)
    field_map = {
        "id": "SESE ID",
        "sub_product_id": "Sub product ID",
        "error_number": "Error number",
        "product_name": "Product name",
        "sub_product_name": "Sub product name",
    }
    with open(file_path, "r", encoding="utf-8") as file:
        data = json.load(file)

    records_by_id = {}
    for record in data:
        fields = {at_name: record.get(key) for key, at_name in field_map.items()}
        fields["Error number"] = (
            None
            if fields["Error number"] is None
            else str(fields["Error number"])
        )
        # Later duplicates of the same id win.
        records_by_id[record["id"]] = fields
    new_records = list(records_by_id.values())

    existing: list[dict[str, Any]] = []
    for page in airtable.get_iter():
        existing.extend(page)
        time.sleep(0.2)  # Airtable rate limit of 5 requests per second

    existing_by_id = {
        record["fields"].get("SESE ID"): record
        for record in existing
        if record["fields"].get("SESE ID") is not None
    }
    status_names_by_record_id = {}
    for record in existing:
        value = record["fields"].get("Status")
        status_names = set()
        if isinstance(value, list):
            for item in value:
                if isinstance(item, str):
                    status_names.add(item)
                elif isinstance(item, dict) and isinstance(item.get("name"), str):
                    status_names.add(item["name"])
        status_names_by_record_id[record["id"]] = status_names

    to_insert: list[dict[str, Any]] = []
    updates_by_record_id: dict[str, dict[str, Any]] = {}

    for fields in new_records:
        current = existing_by_id.get(fields["SESE ID"])
        if current is None:
            to_insert.append(fields)
            continue

        changed = {
            key: value
            for key, value in fields.items()
            if current["fields"].get(key) != value
        }
        current_status = status_names_by_record_id[current["id"]]
        if changed or "Removed" in current_status:
            changed["Status"] = ["Updated"]
            updates_by_record_id[current["id"]] = {
                "id": current["id"],
                "fields": changed,
            }

    new_ids = {record["SESE ID"] for record in new_records}
    for record in existing:
        fields = record["fields"]
        record_id = fields.get("SESE ID")
        if record_id is None or record_id in new_ids:
            continue
        if "Removed" not in status_names_by_record_id[record["id"]]:
            updates_by_record_id[record["id"]] = {
                "id": record["id"],
                "fields": {"Status": ["Removed"]},
            }

    to_update = list(updates_by_record_id.values())

    if to_update:
        for index in range(0, len(to_update), 10):
            airtable.batch_update(to_update[index : index + 10])
            if index + 10 < len(to_update):
                time.sleep(0.2)
    if to_insert:
        airtable.batch_insert(to_insert)

    print(f"Inserted {len(to_insert)} and updated {len(to_update)} SESE errors in AT")
    print(f"Time elapsed (hh:mm:ss.ms) {datetime.now() - start_time}")


if __name__ == "__main__":
    main()
