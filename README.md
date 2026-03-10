## FindMeACinema (Static Site)

This is a static site with three pages:

- `index.html`: Homepage (renamed from `Home.html`)
- `Picker.html`: 6-question movie picker
- `Results.html`: Recommendation view

### Local preview
Open `index.html` in a browser or serve the folder with any static server.

### Deploy on Vercel
- Framework preset: Other / Static Site
- Build command: None
- Output directory: `.` (project root)

### Git setup
```powershell
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Notes
- All links updated to use `index.html` as root.
- Keep relative asset paths (case-sensitive in production).
# MoviePicker
