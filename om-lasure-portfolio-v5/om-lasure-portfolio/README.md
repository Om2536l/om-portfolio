# Omkar Lasure — Engineering Portfolio

A responsive, static personal portfolio website built with plain HTML, CSS and JavaScript. No build tools, framework or backend are required.

## Preview locally
1. Extract the ZIP.
2. Open `index.html` in a browser.

## Publish with GitHub Pages
1. Create a GitHub repository. For a personal site, name it `YOUR-USERNAME.github.io`.
2. Upload **all files and folders inside this ZIP** to the repository root (not the ZIP itself).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. After GitHub Pages finishes publishing, your site will be available at `https://YOUR-USERNAME.github.io/`.

You can also use any repository name and publish from its root; the site URL will include the repository name.

## Add your project photographs
The two project cards currently use designed placeholders. Put your photographs in the `assets/` folder, then replace the placeholder block in `index.html`:

**SMART-THI**
```html
<div class="image-placeholder transformer-placeholder"> ... </div>
```
with:
```html
<img class="project-photo" src="assets/smart-thi.jpg" alt="SMART-THI transformer monitoring prototype">
```

**Smart Electrical Pole**
Replace its `.image-placeholder.pole-placeholder` block with:
```html
<img class="project-photo" src="assets/smart-pole.jpg" alt="Smart Electrical Pole monitoring prototype">
```

The CSS already includes `.project-photo` sizing rules. Use clear, landscape photos where possible. You can rename the image files, but update the `src` attributes to match.

## Personal details to verify before sharing
- Confirm the email address and phone number are the best public contact details.
- Add certificate images or links when you have them.
- Keep the project descriptions aligned with what your prototypes actually demonstrate.
- The testimonials section was not added because no verified testimonials were supplied.
- The internship/work section is transparent because no formal internship or paid employment was listed in the resume.

## Files
- `index.html` — all page content
- `style.css` — responsive styling and typography
- `script.js` — mobile navigation
- `assets/` — add your own photographs here
