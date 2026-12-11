# Replacing card images

Every project and blog card reads its cover from one line in a data file.
The covers in `projects/` and `blog/` are generated stand-ins, so replace them with your own.

## Steps

1. Put your image in `public/images/projects/` (or `public/images/blog/`). PNG, JPG, WebP, AVIF and SVG all work.
2. Open `src/data/projects.ts` (or `src/data/blogs.ts`).
3. Change the `src` of that card's `image` to your file, and update `alt` to describe it:

   ```ts
   image: {
     src: "/images/projects/nemouw-dashboard.webp",
     alt: "Nemouw dashboard showing specialist search results",
     position: "top", // optional, see below
   },
   ```

4. Delete the old stand-in file if you no longer need it.

No width or height is needed. Raster images are resized and compressed automatically.

## Sizing tips

- Cards show the image at a 3:2 ratio and crop with `object-fit: cover`.
- Export at 1200 x 800 px (3:2) so nothing is cropped. Anything 1200 px wide or more looks sharp.
- Keep each file under about 300 KB. WebP gives the best quality for size.
- Screenshots usually have the important part at the top. Set `position: "top"`
  (any CSS `object-position` value works, such as `"center"`, `"bottom"` or `"20% 0%"`).
- Do not put the project name inside the image. The card already shows it as text.
- Write a real `alt`. Describe what the image shows, not "project image".

## Replacing the hero portrait

The halo behind the portrait (`riwa-aura.png`) is cut from the photo's transparency.
After changing `riwa-portrait.png`, rebuild it from the project root (needs Python with Pillow):

```bash
python3 scripts/portrait_aura.py
```
