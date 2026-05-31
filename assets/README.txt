ASSETS — how to personalize
============================

1) YOUR PHOTO (About section)
   - Drop a portrait photo here named:  photo.jpg
   - Then open  index.html  and find the comment:
        <!-- Replace the gradient with your photo ... -->
     Replace the <div class="photo-placeholder"> ... </div> block with:
        <img src="assets/photo.jpg" alt="Huynh Thanh Son">

2) PROJECT SCREENSHOTS (optional, makes it look great)
   - Save screenshots of each live site here, e.g.:
        hrm.jpg, keycap.jpg, book.jpg, food.jpg
   - In index.html each card has a coloured thumbnail like:
        <div class="proj-card__thumb thumb-keycap"><span>...</span></div>
     To use a real screenshot instead, replace that <div> with:
        <div class="proj-card__thumb" style="background:url('assets/keycap.jpg') center/cover;"></div>

Recommended image sizes:
   - photo.jpg          ~ 900 x 1200 (portrait 3:4)
   - project thumbs     ~ 1200 x 700 (landscape)
