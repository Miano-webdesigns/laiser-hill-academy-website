# Updating school calendar and policy content

Both the school calendar and the school policies are driven by JSON files in `data/`. No component changes are needed to add, edit or remove an item.

## Adding a school calendar event

Edit `data/school-calendar.json` and add an object to the array:

```json
{
  "id": "term-1-half-term",
  "title": "Half term begins",
  "audience": "All",
  "start": "2027-02-26T15:30:00+03:00",
  "end": "2027-03-01T07:30:00+03:00",
  "location": "Laiser Hill Academy, Ongata Rongai",
  "note": "Boarders may travel home from 3:30 pm on Friday.",
  "category": "Term dates"
}
```

Field guide:

- `id` (required): unique, lowercase, hyphenated. It is used in the event's own web address, e.g. `/calendar/term-1-half-term/ics`.
- `title` (required): shown on date cards, the calendar page and in calendar apps.
- `audience` (required): who the event applies to, e.g. `All`, `Boarders`, `Day scholars`, `Parents`. Shown as a badge.
- `start` (required): ISO date and time including the Nairobi offset `+03:00`.
- `end` (optional): ISO date and time including `+03:00`. If omitted, the event is treated as one hour long in calendar downloads.
- `allDay` (optional): set to `true` for all-day events. Use date-only intent in `start` (e.g. `2027-03-01T00:00:00+03:00`); `end` is treated as the final day of the event.
- `location` (optional): venue, passed through to calendar downloads.
- `note` (optional): extra detail, passed through to calendar downloads.
- `category` (required): one of `Term dates`, `Exams`, `Events`, `Holidays`, `Meetings`. When more than one category is in use, the calendar page shows filter chips automatically.

How events are displayed:

- The home page "Key Dates" section shows the next 4 upcoming events and hides itself when there are none.
- The `/calendar` page groups events by month. Events that have finished move under "Past events".
- Times are always shown in East Africa Time (`Africa/Nairobi`).

## Publishing a school policy

Edit `data/policies.json`. Each policy has this shape:

```json
{
  "slug": "uniform-policy",
  "title": "Uniform Policy",
  "summary": "How learners are expected to dress in school uniform at Laiser Hill Academy.",
  "status": "published",
  "updated": "2027-01-15",
  "sections": [
    {
      "heading": "Everyday uniform",
      "body": "All learners wear the school uniform during the school day.\n\n- School blazer and tie\n- Black leather shoes"
    }
  ]
}
```

Field guide:

- `slug` (required): unique, lowercase, hyphenated. It becomes the page address `/policies/<slug>`.
- `title` (required): page heading, card title and share title.
- `summary` (required): one or two neutral sentences shown on the index card and under the policy title.
- `status` (required): `coming-soon` or `published`.
  - `coming-soon` shows a polite notice, adds `noindex` to the page and leaves it out of the sitemap.
  - `published` shows the policy body and includes the page in the sitemap.
- `updated` (optional): date the policy was last reviewed, e.g. `2027-01-15`. Shown on the status badge as "Updated 15 Jan 2027".
- `sections` (optional): body content. Each section has a `heading` and `body`. The body accepts simple Markdown: blank lines separate paragraphs, `- ` lines become bullet lists, `1. ` lines become numbered lists, `**bold**`, `*italic*` and `[links](https://example.com)` are supported.
- `pdf` (optional): path to a PDF, e.g. `/documents/policies/uniform-policy.pdf`.

### Publishing with a PDF instead of sections

1. Save the PDF in `public/documents/policies/`, for example `public/documents/policies/uniform-policy.pdf`.
2. In `data/policies.json`, set `"pdf": "/documents/policies/uniform-policy.pdf"` and `"status": "published"`.
3. The policy page will embed the PDF with download and open-in-new-tab buttons. `sections` can be left out when a PDF is used.

After editing either JSON file, commit the change. The site rebuilds and the pages, calendar downloads and sitemap update automatically.
