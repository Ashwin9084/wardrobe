# Digital Wardrobe

A static site: no build step, no server. Open `index.html` to use it locally.

## Put it online with GitHub Pages

1. Create a public repository on GitHub, for example `wardrobe`.
2. Upload everything in this folder to it, or from this folder run:

       git init -b main
       git add .
       git commit -m "Digital Wardrobe"
       git remote add origin https://github.com/YOUR-NAME/wardrobe.git
       git push -u origin main

3. In the repository: Settings, Pages, Deploy from a branch, `main`, `/ (root)`, Save.

The site appears at `https://YOUR-NAME.github.io/wardrobe/` after a minute or two.

## Files

- `closet.js`: every item and its details. Add shoes or new clothes here. The `Shoes` section shows up once it has an item with `section:"Shoes"`.
- `stylist.js`: the rules that score outfits.
- `img/`: transparent pictures, named by the numbers used in `closet.js`.

Saved outfits live in the browser you saved them in. A copied outfit link works for anyone.
