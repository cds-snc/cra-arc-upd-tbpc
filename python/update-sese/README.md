# update-sese

Syncs the latest SESE errors JSON file to Airtable.

Drop files named `sese-MM-DD-YYYY.json` (e.g. `sese-11-26-2026.json`) in `src/source/`. The file with the latest date is used. Each file is a JSON array of records:

```json
[{ "id": 6477, "sub_product_id": 45, "error_number": "464", "product_name": "My Business Account", "sub_product_name": "Error" }]
```

Records are matched on `SESE ID`: new ones are inserted and changed ones are updated.

## Environment

- `AIRTABLE_TOKEN`
- `AIRTABLE_BASE_SESE` (falls back to `AIRTABLE_BASE_PAGES`)
- `SESE_TABLE_NAME` (default `SESE errors`)

The table needs the columns `SESE ID`, `Sub product ID`, `Error number`, `Product name` and `Sub product name`.

The Airtable client provides `getSESE(lastUpdatedDate?)` to read these records,
including their `Status`. Configure `AIRTABLE_BASE_SESE` and, if needed,
`SESE_TABLE_NAME` for the reader.
The database updater's `SeseService.updateSese()` stores the records in the
`sese` collection and links all portal pages whose `screen_id` exactly matches
the error number. Removed records are retained with their status. The service
must be invoked separately; it is not scheduled by this script.

## Usage

```bash
npm run update-sese:sync
npm run update-sese
```
