# Physics of Waves Website

Static course website ready for GitHub Pages.

## Add PDFs and images

1. Put all PDF files in `assets/pdfs`.
2. Put images in `assets/images`.
3. The time-table image is expected at `assets/images/timetable.png`.
4. The announcement image is expected at `assets/images/announcement.png`.
5. If you use different filenames, edit the matching `href` or `src` in `index.html`.

The upload box on the home page is a browser preview helper. It does not permanently upload files to GitHub; final files must be committed to the repository.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload these files and folders:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
   - `.nojekyll`
   - `assets/images`
   - `assets/pdfs`
3. In GitHub, open `Settings` > `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select branch `main` and folder `/root`.
6. Save. GitHub will show the public website URL after deployment.

## Local preview

Open `index.html` directly in a browser, or run a simple static server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
