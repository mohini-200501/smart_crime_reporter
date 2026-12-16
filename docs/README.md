# Project diagrams

Design diagrams for **AI Crime Report Analyzer With Similar Cases Finder**, drawn from
the current source code. They are draw.io files, so you can edit them and export
images for the project report.

| File | Diagram | Report chapter |
|---|---|---|
| [01_system_architecture.drawio](diagrams/01_system_architecture.drawio) | System architecture (three tiers + Gemini) | System design |
| [02_er_diagram.drawio](diagrams/02_er_diagram.drawio) | Entity relationship diagram (database tables) | Database design |
| [03_use_case_diagram.drawio](diagrams/03_use_case_diagram.drawio) | Use case diagram | Requirements analysis |
| [04_class_diagram.drawio](diagrams/04_class_diagram.drawio) | Class diagram (models and modules) | System design |
| [05_data_flow_diagrams.drawio](diagrams/05_data_flow_diagrams.drawio) | DFD Level 0 and Level 1 (two pages) | System analysis |
| [06_sequence_analyze_report.drawio](diagrams/06_sequence_analyze_report.drawio) | Sequence diagram: analyzing a report | Detailed design |
| [07_activity_report_lifecycle.drawio](diagrams/07_activity_report_lifecycle.drawio) | Activity diagram: submitting and analyzing a report | Detailed design |

## What each diagram shows

**System architecture.** The browser talks to the Django project `crime_analyzer`,
which routes requests to two apps: `crime` (reports, legal sections, Gemini
analysis) and `analytics` (the dashboard). Both use the Django ORM and a MySQL
database. The `crime` app calls the external Google Gemini API. Two loaders fill
the database from source files: `load_dataset.py` reads the CSV dataset, and
`manage.py load_legal_sections` reads `crime/data/bns_sections.json`.

**ER diagram.** Two project tables, `crime_crimereport` and `crime_legalsection`,
plus Django's built-in authentication tables. A user submits zero or more
reports (`submitted_by`, set to NULL if the user is deleted). Two links are
stored in JSON columns rather than foreign keys, and are drawn dashed:
`similar_cases` points to other reports, and `suggested_sections` points to legal
sections by section number.

**Use case diagram.** Four actors with growing rights: a Guest can browse public
pages and the legal reference; a Registered User can also submit and view their
own reports and dashboard; an Analyst (member of the `canAnalyse` group) can also
see every report and run AI analysis. The Administrator manages accounts and data
through Django admin and the loaders. "Analyze report" includes three AI steps
that use the Gemini API.

**Class diagram.** The two models with their fields and methods, Django's `User`
and `Group`, and the modules that use them: `crime.views`, `analytics.views`,
`analytics.stats`, the `load_legal_sections` command and `load_dataset.py`.

**Data flow diagrams.** Level 0 shows the system as one process exchanging data
with its five external entities. Level 1 splits it into six processes
(authenticate, submit and view reports, analyze, browse legal reference,
generate analytics, administer and import data) and three data stores (users,
crime reports, legal sections).

**Sequence diagram.** The steps behind the "Analyze report" button: permission
check, loading the section catalogue, running the AI summary and section
suggestions in worker threads while the similar-case search runs, then saving
and showing the results. The `opt` block (classifying the report) runs only for
reports typed in by users, because dataset rows already carry a crime type,
city and weapon.

**Activity diagram.** The path from opening the report form to seeing the
analysis, with the decision points (logged in, valid date, analyst permission)
and the three AI steps running in parallel.

## Opening and exporting

- **VS Code:** install the *Draw.io Integration* extension (`hediet.vscode-drawio`)
  and open any `.drawio` file.
- **Browser:** open <https://app.diagrams.net> and choose *File > Open from > Device*.
- **For the report:** *File > Export as > PNG* (zoom 200% for sharp print) or
  *PDF*. For DFDs, export each page separately.

## Keeping them accurate

The diagrams match the code as of December 2026. When a model, URL or role
changes, update the matching diagram in the same pull request so the report and
the code don't drift apart.
