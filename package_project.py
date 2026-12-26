import zipfile
import os
import shutil

source_dir = r"C:\Users\shrey\.gemini\antigravity\scratch\online-bookstore"
brain_dir = r"C:\Users\shrey\.gemini\antigravity\brain\69ca977f-0607-4fd1-8bb3-9c90dc3497bd"

files_to_zip = [
    "index.html",
    "app.js",
    "mockData.js",
    "styles.css",
    "package.json",
    "serve_static.js",
    "vercel.json",
    "README.md",
    "app.bundle.js",
    "babel.min.js",
    "build.js",
    "direct_url.txt"
]

zip_filename = "Online_Book_Management_System_Project.zip"
zip_filepath = os.path.join(source_dir, zip_filename)

with zipfile.ZipFile(zip_filepath, 'w', zipfile.ZIP_DEFLATED) as zipf:
    for file_name in files_to_zip:
        file_path = os.path.join(source_dir, file_name)
        if os.path.exists(file_path):
            zipf.write(file_path, arcname=file_name)
            print(f"Added {file_name} to zip.")

brain_zip_filepath = os.path.join(brain_dir, zip_filename)
shutil.copyfile(zip_filepath, brain_zip_filepath)
print(f"Successfully created zip package: {zip_filepath}")
print(f"Copied zip to brain directory: {brain_zip_filepath}")
