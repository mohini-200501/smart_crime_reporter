# AI Crime Report Analyzer

**Project and technology guide**

This guide explains the current Django project: its Python concepts, project/app
structure, request flow, database and ORM, templates, static and media files,
settings, admin, AI integration, libraries, versions, and Git workflow. The
descriptions are based on the source code and local development environment.
Where a capability is not implemented, that is stated explicitly.

## 1. What the project does

AI Crime Report Analyzer is a Django web application for signing in, submitting
crime reports, browsing a user's reports, filtering and paging through those
reports, and optionally requesting a Gemini-generated review. It can also
validate and bulk-import structured records from `crime_dataset_india.csv`.

The review is informational: the prompt asks Gemini to summarize provided
facts, identify missing or unclear details, and suggest neutral follow-up
questions. It explicitly tells the model not to infer guilt or identify a
suspect. The generated text is not a legal conclusion and must be checked by a
person.

The home page and navigation mention similar cases, but the current URL and view
code do not implement a similar-case matching feature. The "Cases" navigation
link is currently a placeholder (`#`).

## 2. Django project versus Django app

- A **Django project** is the whole website configuration and runtime. Here
  `crime_analyzer/` contains settings, the root URL configuration, and WSGI/ASGI
  entry points. `manage.py` selects `crime_analyzer.settings` when running
  management commands.
- A **Django app** is a reusable part of a project, organized around a domain
  or feature. Here `crime/` contains the report model, views, URL patterns,
  admin setup, migrations, tests, templates, and static assets.
- A project can contain multiple apps. An app is not a separate server or
  database; it is a modular component connected to the project.

The app is registered in `crime_analyzer/settings.py` through
`INSTALLED_APPS`, which includes `'crime'`. Django discovers the app
configuration in `crime/apps.py` (`CrimeConfig`, with `name = 'crime'`). The
project's root URL configuration connects the app with
`path('', include('crime.urls'))`. These are two related but different
registrations: `INSTALLED_APPS` enables Django's app features and model
discovery; `include()` connects the app's web routes.

## 3. How a request moves through the project

1. A visitor's browser requests a URL such as `/reports/`.
2. `crime_analyzer/urls.py` sends the request to the included
   `crime/urls.py` patterns.
3. Django matches the URL to a view function in `crime/views.py`.
4. The view reads request data, checks authentication/permissions where
   required, and uses the `CrimeReport` ORM model to query or update the
   configured database.
5. The view returns a redirect or renders an HTML template with context data.
6. The browser renders the HTML and requests static CSS, JavaScript, and image
   files separately.
7. For AI analysis, the report-detail view calls the Google Gemini SDK. A
   successful result is saved to the report; a handled API or timeout error is
   shown without deleting the report.

| Page/action | URL | View or handler | Access |
|---|---|---|---|
| Home | `/` | `home` | Public |
| About | `/about/` | `about` | Public |
| Sign in / sign out | `/login/`, `/logout/` | Django auth views | Authentication |
| Report archive | `/reports/` | `reports` | Signed-in users; scoped to the current user |
| Submit a report | `/report/` | `report_form` | Signed-in users |
| Report detail and optional analysis | `/report/<slug>/` | `report_detail` | Signed-in owner; analysis also requires permission |
| Django admin | `/admin/` | Django admin site | Staff/superuser permissions |

## 4. Python concepts and variables used

Python variables are names that refer to values. Python is dynamically typed:
the value determines its type, rather than a type declaration on each
assignment. The project uses these common types and patterns:

| Concept | Example from this project | Meaning |
|---|---|---|
| String (`str`) | `title`, `description`, `search_query` | Text such as report titles or user input |
| Integer (`int`) | `report_number`, `victim_age`, `page_number` | Whole-number values |
| Boolean (`bool`) | `case_closed`, `DEBUG` | True/false state |
| `None` | Optional integer/date fields and empty statuses | Represents a missing or unknown value |
| List (`list`) | `urlpatterns`, `INSTALLED_APPS`, `new_reports` | Ordered collection |
| Tuple (`tuple`) | The CSV importer loops over a tuple of date-field names | Fixed ordered collection |
| Dictionary (`dict`) | View context, database configuration, CSV records | Key/value mapping |
| Set (`set`) | `seen_report_numbers`, `existing_numbers` | Unique values; efficient duplicate checks |
| Function parameters and local variables | `generate_crime_analysis(title, ...)`, `request`, `report` | Inputs and temporary names scoped to a function |
| Environment variables | `GEMINI_API_KEY`, `DB_NAME` | Configuration values read outside source code |

For example, `report_list` in the archive view is a variable holding a Django
QuerySet (a lazy database query). `search_query` is a string read from the URL's
query parameters. `analysis_error` starts as `None` and becomes a message if
the Gemini request fails. In the CSV loader, `records` is a list of dictionaries
and `seen_report_numbers` is a set used to reject duplicate input.

Other Python concepts used include imports and modules, functions, conditional
statements (`if` / `elif` / `else`), loops, exception handling (`try` /
`except`), classes, decorators such as `@login_required`, context managers
such as `with transaction.atomic()`, and f-strings. Django's model and admin
classes use inheritance from framework classes.

## 5. Models, ORM, migrations, and SQL

### The `CrimeReport` model

`crime/models.py` defines `CrimeReport`, a Python class that subclasses
`django.db.models.Model`. Each model instance represents one report; the model
definition describes its columns and relationships. Django's ORM translates
Python operations into database-specific SQL.

The model fields include:

- `title`, `description`, and `location` for manually submitted reports.
- `date_reported`, `analysis`, and `created_at`.
- Optional dataset fields such as `report_number`, occurrence dates, `city`,
  crime code and description, victim age and gender, weapon, crime domain,
  police deployment, case status, and case-closed date.
- `submitted_by`, a foreign key to Django's configured user model.

`blank=True` means a field may be left blank in forms/validation;
`null=True` means the database column can store SQL `NULL`. These have distinct
meanings. `auto_now_add=True` records the creation time. `on_delete=SET_NULL`
preserves a report if its linked user is deleted, while setting its owner field
to `NULL`. Django supplies the primary-key `id` automatically. `__str__()`
provides a human-readable representation, and `get_url_slug()` creates a
readable slug ending in the record ID.

### ORM examples

The project uses ORM calls such as:

```python
CrimeReport.objects.create(
    title=title,
    description=description,
    location=location,
    date_reported=parsed_date_reported,
    submitted_by=request.user,
)

CrimeReport.objects.filter(submitted_by=request.user)
CrimeReport.objects.filter(city=city_filter).order_by("-date_reported", "-pk")
```

`objects` is Django's model manager. `filter()` builds a query, `create()`
inserts a record, and `order_by()` sorts results. `Q` objects let the archive
combine alternatives such as matching a search term against a title **or**
description. QuerySets are generally lazy: Django waits to execute the query
until results are needed.

### Equivalent SQL concepts

The ORM is the normal database interface in the application; this project does
not need hand-written SQL for ordinary report CRUD. The following illustrates
the corresponding SQL shape (the actual table and types are generated by
migrations and may vary by database):

```sql
-- Read reports owned by one user, newest first
SELECT *
FROM crime_crimereport
WHERE submitted_by_id = ?
ORDER BY date_reported DESC, id DESC;

-- Insert a report (illustrative; Django normally performs this)
INSERT INTO crime_crimereport
    (title, description, location, date_reported, submitted_by_id)
VALUES
    (?, ?, ?, ?, ?);

-- Update its saved analysis
UPDATE crime_crimereport
SET analysis = ?
WHERE id = ?;
```

`SELECT` reads rows, `INSERT` adds rows, `UPDATE` changes rows, and `DELETE`
removes rows. `WHERE` filters records; `ORDER BY` sorts them; `?` represents a
parameter placeholder in this illustrative SQL, not text to concatenate from
user input. Django's ORM parameterizes database operations.

### Migrations and database configuration

Files in `crime/migrations/` are versioned schema changes. The initial migration
creates the model, later migrations add dataset and AI fields, and the current
owner/permission migration adds the user relationship and the `can_analyse`
permission/group setup. Run migrations with:

```bash
python manage.py makemigrations
python manage.py migrate
```

The current `DATABASES['default']['ENGINE']` is
`django.db.backends.mysql`. Database name, username, password, host, and port
are read from `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, and `DB_PORT`
environment variables. `python-dotenv` loads a local `.env` file when present.
The repository also has a `db.sqlite3` file, but its presence does **not** make
SQLite the active backend: the checked-in settings select MySQL. The MySQL
server version cannot be determined from the application source.

The CSV importer validates headers, integer/date values, required fields and
duplicate report numbers. It uses `transaction.atomic()` and
`bulk_create()` in batches. Imported rows have no `submitted_by` unless set by
code, and the report archive filters to the signed-in user's own reports;
therefore imported, ownerless rows are not shown in that personal archive by
default.

## 6. URL patterns: how to define and connect a URL

The app defines URL patterns in `crime/urls.py` with Django's `path()`:

```python
path("reports/", views.reports, name="reports")
path("report/<slug:slug>/", views.report_detail, name="report_detail")
```

The first argument is the URL pattern, the second is the view, and `name` is a
stable reverse-lookup name. `<slug:slug>` captures a slug-shaped segment and
passes it to the view as the `slug` argument. In templates,
`{% url 'reports' %}` builds a link from the name rather than hard-coding the
URL. In Python, `redirect('report_detail', slug=...)` does the same kind of
reverse lookup.

At the project level, `crime_analyzer/urls.py` mounts Django admin at
`/admin/` and includes the app's patterns at the site root. To add a page,
define a view, add a named pattern to `crime/urls.py`, and render the intended
template from that view.

## 7. Templates and template inheritance

Django templates mix HTML with a small presentation language:

- `{{ report.title }}` outputs a value (escaped by default).
- `{% if ... %}`, `{% for ... %}` provide conditional and repeated rendering.
- Filters such as `|date`, `|default`, `|truncatechars`, and `|urlencode`
  transform display values.
- `{% url ... %}` reverses a named route.
- `{% load static %}` enables the static-file tag.
- `{% csrf_token %}` adds the CSRF token to a POST form.
- `{% include "crime/navbar.html" %}` inserts a reusable template fragment.

### What template inheritance means

Template inheritance lets a shared parent template define a common page shell
(head, navigation, footer, and named blocks). A child extends that shell and
fills or overrides its blocks:

```django
{# base.html #}
<html>
  <head><title>{% block title %}Crime reports{% endblock %}</title></head>
  <body>
    {% include "crime/navbar.html" %}
    <main>{% block content %}{% endblock %}</main>
  </body>
</html>

{# report.html #}
{% extends "base.html" %}
{% block title %}Reports{% endblock %}
{% block content %}<h1>Reports</h1>{% endblock %}
```

**Current implementation detail:** the current page templates do not use
`{% extends %}` or `{% block %}`. They repeat their document shell and use
`{% include "crime/navbar.html" %}` to reuse the navigation. This is template
inclusion, not template inheritance. Inheritance is explained here because it
is a core Django concept and a possible way to reduce repeated page markup.

## 8. Static files and media files

**Static files** are application assets shipped with the code: CSS,
JavaScript, logos, and illustrations. This project stores them beneath
`crime/static/`, with `STATIC_URL = 'static/'` and
`STATICFILES_DIRS = [BASE_DIR / 'crime' / 'static']`. Templates use tags such as
`{% static 'css/output.css' %}` to generate asset URLs. `input.css` imports
Tailwind; the generated `output.css` is served to the pages. JavaScript files
show an analysis loading state and render the model's Markdown-like text.

**Media files** are user-uploaded files such as photographs or documents. A
typical Django setup defines `MEDIA_URL` and `MEDIA_ROOT`, adds development
URL serving, and uses `FileField` or `ImageField` on a model. This project
currently has no `MEDIA_URL`, `MEDIA_ROOT`, `FileField`, `ImageField`, or
upload form. Therefore there is no configured media-upload workflow. Static
and media URLs have different purposes and should not be confused.

For production, static assets are normally collected and served by a web
server/CDN; user media, if added, needs its own secure storage and access
policy.

## 9. Django admin and model registration

`crime/admin.py` registers `CrimeReport` with Django admin using:

```python
@admin.register(CrimeReport)
class CrimeReportAdmin(admin.ModelAdmin):
    list_display = ("title", "submitted_by", "location", "date_reported")
    list_filter = ("submitted_by", "city", "case_closed")
    search_fields = ("title", "description", "location", "city")
```

The decorator registers the model with the admin site. `list_display` selects
columns on the listing page, `list_filter` adds sidebar filters,
`search_fields` enables admin search, and `readonly_fields` prevents editing
the configured field in that admin form. The model also declares the custom
`crime.can_analyse` permission. A migration creates the `canAnalyse` group and
assigns that permission to the group; an administrator must place the intended
users in the group. The report detail view checks that permission before
calling Gemini. Admin access itself requires a staff account and the relevant
model permissions; create a superuser with `python manage.py createsuperuser`.

## 10. Settings explained

The principal settings in `crime_analyzer/settings.py` are:

- `BASE_DIR`: absolute project root calculated with `pathlib.Path`.
- `SECRET_KEY`: cryptographic signing key; the current source contains a
  development-style hard-coded value. Move it to a protected environment
  variable before deployment and rotate any key that has been exposed.
- `DEBUG = True`: enables development diagnostics; set to `False` in
  production.
- `ALLOWED_HOSTS = []`: hostnames permitted by Django; configure these for
  deployment.
- `INSTALLED_APPS`: Django's built-in admin, auth, contenttypes, sessions,
  messages and staticfiles apps, plus the `crime` app.
- `MIDDLEWARE`: request/response components for security, sessions, common
  HTTP behavior, CSRF, authentication, messages and clickjacking protection.
- `ROOT_URLCONF`: points to `crime_analyzer.urls`.
- `TEMPLATES`: enables Django templates, app template discovery via
  `APP_DIRS=True`, and request/auth/messages context processors.
- `WSGI_APPLICATION`: WSGI application path for compatible web servers;
  `crime_analyzer/asgi.py` provides the ASGI entry point.
- `DATABASES`: selects MySQL and reads connection values from environment
  variables.
- `AUTH_PASSWORD_VALIDATORS`: enables similarity, minimum-length, common and
  numeric-password checks.
- `LANGUAGE_CODE`, `TIME_ZONE`, `USE_I18N`, `USE_TZ`: language, time zone and
  localization/time-zone behavior.
- `STATIC_URL`, `STATICFILES_DIRS`: static asset URL and source directory.
- `LOGIN_URL`, `LOGIN_REDIRECT_URL`, `LOGOUT_REDIRECT_URL`: authentication
  redirects used by Django.

`load_dotenv()` loads local environment values, and `os.getenv()` reads them.
Keep `.env` out of Git (the repository's `.gitignore` already excludes it) and
never commit API keys, database passwords, or production secrets.

The file defines a `MAILERS` dictionary with the console email backend. That
name is not Django's standard email setting (`EMAIL_BACKEND`), so it should not
be assumed to configure Django email sending.

## 11. Gemini AI integration

The AI helper `generate_crime_analysis()` in `crime/views.py`:

1. Reads `GEMINI_API_KEY` from the process environment.
2. Builds a prompt from the report title, description, location and reported
   date, with instructions for a neutral, fact-only review.
3. Creates a Google Gen AI client and calls
   `client.interactions.create(model='gemini-3.8-flash', ...)`.
4. Sets a 30-second timeout, checks for empty output, and returns stripped text.
5. Converts timeout and Google API errors into a project-specific
   `GeminiAPIError`, which the view logs and displays as an error message.

Analysis is a separate POST action from report submission. The report is saved
first; the analysis view checks `request.user.has_perm('crime.can_analyse')`.
On success, it stores the generated text in `CrimeReport.analysis`. On failure,
the existing report remains available. The detail page shows a warning that
AI-generated text may be inaccurate and is not a legal conclusion.

The model identifier in the source is **`gemini-3.8-flash`**. This is the
configured Gemini model name, not the SDK version. Confirm model availability
and access with Google's current API documentation and account configuration.
The key is not stored in source code by the integration; provide it through
`GEMINI_API_KEY`.

## 12. Libraries, frameworks, and technologies

| Technology / package | Version found or declared | Purpose |
|---|---|---|
| Python | 3.12.3 (local virtual environment) | Backend language and CSV import utility |
| Django | 6.1.1 (local environment) | Web framework, ORM, routing, authentication, templates, admin, migrations, and tests |
| Google Gen AI Python SDK (`google-genai`) | 3.6.1 (local environment) | Sends the analysis request to Gemini |
| Gemini model | `gemini-3.8-flash` (configured in source) | Text generation for report review |
| `python-dotenv` | 1.2.4 (local environment) | Loads local environment settings from `.env` |
| `mysqlclient` | 2.3.0 (local environment) | MySQL database driver used by Django's MySQL backend |
| MySQL | Backend configured; server version not specified | Relational database for Django ORM data |
| Tailwind CSS | 4.3.3 (`package.json` range `^4.3.3`; installed lock version 4.3.3) | Utility-first CSS styling |
| `@tailwindcss/cli` | 4.3.3 (`package.json` range `^4.3.3`; installed lock version 4.3.3) | Compiles Tailwind input into `crime/static/css/output.css` |
| Node.js / npm | 24.14.0 / 11.9.0 (local environment) | Runs the Tailwind CLI build toolchain |
| HTML and CSS | Browser standards | Page structure and styling |
| JavaScript | Browser-native scripts | Analysis loading UI and local Markdown-like rendering |
| SQLite file | File exists, but not selected by current settings | Not the configured runtime database in the inspected source |
| Git | Repository history present | Source version control and collaboration |

Python standard-library modules used include `os`, `logging`, `datetime`,
`csv`, `argparse`, `pathlib`, and test/mocking utilities. These are included
with Python and are not separate third-party packages. The project uses plain
JavaScript for its small browser behaviors; the Markdown-like renderer is a
project script, not a separately installed Markdown library.

Version caveat: Python package versions above were read from the active local
virtual environment; JavaScript versions were read from the local npm install
and lockfile. `package.json` declares compatible Tailwind 4.3.3 ranges. No
Python requirements/lock file is tracked in the repository, so reproduce
Python dependencies from a separately maintained dependency list rather than
assuming every environment has identical versions. The actual MySQL server
version is not stated in the source.

## 13. Dataset import and validation

`load_dataset.py` uses Python's `csv`, `argparse`, `datetime`, and `pathlib`
modules. Its `read_records()` function checks required headers, parses
integers/dates/Yes-No case status, rejects duplicate report numbers and
invalid required fields, and returns normalized dictionaries. `--dry-run`
validates the CSV without writing to the database. A normal import initializes
Django, skips report numbers already present, converts dates to timezone-aware
values, then inserts records in batches inside a database transaction.

Examples:

```bash
python load_dataset.py --dry-run
python load_dataset.py --csv crime_dataset_india.csv --batch-size 1000
```

## 14. Git: what it is and how it is used

Git is the distributed version-control system used to record source changes.
A **repository** stores history; a **commit** is a named snapshot; a **branch**
is an independent line of work; a **remote** is a hosted copy used for
collaboration. A typical safe workflow is:

```bash
git status
git switch -c docs/project-guide
git add PROJECT_TECHNICAL_GUIDE.md PROJECT_TECHNICAL_GUIDE.docx
git commit -m "Add project technical guide"
git push -u origin docs/project-guide
```

Review `git diff` before staging or committing. Keep generated virtual
environments, `node_modules`, local databases, CSV data, credentials, and
`.env` files out of commits unless there is a specific, safe reason to version
them; this repository's `.gitignore` excludes these local/dependency files.
Do not commit secrets. Pull/merge changes from teammates deliberately and
resolve conflicts before creating the final commit. This guide documents Git;
it does not create a commit or push changes.

## 15. Running the application

With Python dependencies installed, MySQL running, the database configured in
the environment, and migrations applied:

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

The development server is normally available at `http://127.0.0.1:8000/`.
Set `GEMINI_API_KEY` to enable the analysis action, and assign authorized users
to the `canAnalyse` group. Run `npm run build:css` to start the Tailwind watcher; it watches
`crime/static/css/input.css` and writes the generated
`crime/static/css/output.css` until the process is stopped.

Before production deployment, set `DEBUG=False`, configure `ALLOWED_HOSTS`,
move `SECRET_KEY` and database/API credentials to protected environment
variables, use HTTPS and a production-capable server, and configure static
file collection/serving. Review privacy, retention and authorization policies
before sending sensitive report text to an external AI service.
