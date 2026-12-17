MUHAMMED SHANID K.L - PORTFOLIO WEBSITE
=======================================

HOW TO PREVIEW
--------------
Extract the ZIP and double-click index.html. It needs an internet connection
the first time because Bootstrap 5, Bootstrap Icons and the Inter font load
from a CDN.

HOW TO PUBLISH ON GITHUB PAGES
------------------------------
1. Create a GitHub repository and upload everything in this folder
   (index.html must stay in the root).
2. Settings > Pages > Source: "Deploy from a branch" > main / (root).
3. Your site will be live at https://<username>.github.io/<repository>/

FOLDER STRUCTURE
----------------
index.html
resume.pdf               <- your downloadable resume (root folder)
css/style.css
js/main.js
images/                  <- all images (PNG only)

HOW TO REPLACE AN IMAGE
-----------------------
Save your own picture as PNG, rename it to the exact filename below, and
overwrite the file in the images folder. No code changes are needed.
Images are never stretched: they are cropped to fit (centre/top), so
use the recommended size or ratio for the best result.

  File               Where it appears                 Recommended size
  ---------------    -----------------------------    -----------------
  image1.png         Hero / home portrait             1000 x 1250 px (4:5)
  image2.png         About section photo              900 x 1125 px (4:5)
  image3.png         Experience section image         1000 x 800 px (5:4)
  image4.png         Contact banner background        1600 x 600 px (8:3)
  project1.png       Project card 1                   1200 x 800 px (3:2)
  project2.png       Project card 2                   1200 x 800 px (3:2)
  project3.png       Project card 3                   1200 x 800 px (3:2)
  certificate1.png   Certified Digital Marketing      1200 x 850 px (24:17)
                     Course (IPCS Global)
  certificate2.png   Internship completion            1200 x 850 px (24:17)
                     (BTOD Academy)
  logo.png           Header logo                      512 x 512 px (square)
  favicon.png        Browser tab icon                 256 x 256 px (square)

Tip for image1.png: it sits on the right of the hero card and rises a
little above it, like the reference design. For this look, use a PNG
with a TRANSPARENT background (a cut-out portrait); black and white
photos match the style. If your photo has a solid background, open
css/style.css and set --portrait-rise to 0 so it stays inside the card.
Keep your face in the upper middle of the photo, because the image is
cropped from the top if your ratio differs from 4:5.

RESUME
------
Replace resume.pdf (root folder) with your own PDF using the same name.
The "Download CV" buttons use it automatically.

THINGS TO EDIT IN THE CODE (index.html)
---------------------------------------
1. PROJECTS: The three project cards are sample showcases of your skill
   areas (paid ads, SEO and content, social media). Replace the title,
   description and "focus" text in the data-* attributes of each
   <button class="project"> with your real work. Set data-link to the real
   project URL. If you leave data-link empty (data-link="") the
   "View project" button is hidden. At the moment it points to your LinkedIn.
2. EXPERIENCE: The BTOD Academy entry has no dates yet. Add them in the
   Experience section, and edit the bullet points to match your actual
   responsibilities and results.
3. CERTIFICATES: Add more cards by copying a <div class="col-md-6 reveal">
   block in the Certifications section, with certificate3.png.

CHANGING COLOURS
----------------
Open css/style.css. The colours are CSS variables at the top of the file:
  --primary   (black: buttons, bullets, dark sections)
  --bg        (page background)
  --card      (light grey hero card)
  --surface   (white cards)
  --text      (main text)
  --muted     (secondary text and the grey headline line)

CONTACT FORM
------------
GitHub Pages has no backend, so the form opens the visitor's email app with
the message pre-filled, addressed to shanidshani206@gmail.com. For a form
that sends directly, connect a free service such as Formspree.
