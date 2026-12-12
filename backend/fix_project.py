from pathlib import Path
import re

settings = Path("config/settings.py")
s = settings.read_text(encoding="utf-8")

if "'DIRS': []," in s:
    s = s.replace("'DIRS': [],", "'DIRS': [BASE_DIR / 'templates'],", 1)
elif '"DIRS": [],' in s:
    s = s.replace('"DIRS": [],', '"DIRS": [BASE_DIR / "templates"],', 1)

settings.write_text(s, encoding="utf-8")

views = Path("accounts/views.py")
v = views.read_text(encoding="utf-8")

new_home = '''def home(request):
    return render(request, "index.html")


'''

v, count = re.subn(
    r'def home\(request\):.*?(?=def register\(request\):)',
    new_home,
    v,
    count=1,
    flags=re.S
)

if count != 1:
    raise SystemExit("Home view replacement failed. Backup is available.")

views.write_text(v, encoding="utf-8")

# Update frontend links and JavaScript path
html = Path("templates/index.html")
h = html.read_text(encoding="utf-8")

h = h.replace('href="index.html"', 'href="/"')
h = h.replace('href="login.html"', 'href="/login/"')
h = h.replace('src="script.js"', 'src="{% static "script.js" %}"')

html.write_text(h, encoding="utf-8")

print("Template, CSS, JS and Home view updated.")
