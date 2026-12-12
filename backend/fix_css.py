from pathlib import Path

p = Path("templates/index.html")
html = p.read_text(encoding="utf-8")

if "{% load static %}" not in html:
    html = html.replace("<head>", "<head>\n    {% load static %}", 1)

if "static 'style.css'" not in html:
    html = html.replace("</head>", '    <link rel="stylesheet" href="{% static \'style.css\' %}">\n</head>', 1)

p.write_text(html, encoding="utf-8")
print("CSS link added successfully!")
