import os

path = r"c:\Users\noafi\Downloads\justcheckign\portfolio"

for root, _, files in os.walk(path):
    if "node_modules" in root or "dist" in root:
        continue
    for f in files:
        if f.endswith(".jsx") or f.endswith(".html"):
            file_path = os.path.join(root, f)
            try:
                with open(file_path, "r", encoding="utf-8") as file:
                    content = file.read()
            except UnicodeDecodeError:
                with open(file_path, "r", encoding="windows-1252", errors="ignore") as file:
                    content = file.read()
            
            # PowerShell might have corrupted the dashes into  (U+FFFD)
            # So I will replace - with a simple hyphen, and normal em/en dashes
            if "—" in content or "–" in content or "" in content:
                new_content = content.replace("—", "-").replace("–", "-").replace("-", "-").replace("", "-")
                with open(file_path, "w", encoding="utf-8") as file:
                    file.write(new_content)
                print(f"Replaced in {file_path}")
