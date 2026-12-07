import zipfile

FILES = ["manifest.json", "background.js", "compose-script.js", "icon.svg"]

with zipfile.ZipFile("paste-cleaner.xpi", "w", zipfile.ZIP_DEFLATED) as z:
    for f in FILES:
        z.write(f)
print("paste-cleaner.xpi kész")
