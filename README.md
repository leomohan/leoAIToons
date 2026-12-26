# leoAIToons

Cartoons about life with AI, by Mohan Krishnamurthy: https://leoaitoons.pages.dev

A plain HTML site with no build step.

## Publish a new cartoon

1. Add the picture to this folder as `leoAIToons-30.jpg` (use the next number).
2. In `js/cartoons.js`, copy the first line to the top of the list, then change the number, title, topic and words.
3. Replace `latest.jpg` with the same picture. Link previews on WhatsApp, LinkedIn and so on use it.

Optional: add a small copy, 640 pixels wide, as `thumbs/leoAIToons-30.webp`. Without one, the archive uses the full picture, which loads more slowly.

## Files

- `index.html`: the page
- `js/cartoons.js`: the list of cartoons
- `js/site.js`: browsing, search, enlarging and sharing
- `js/view.js`: picks the mobile, tablet or desktop layout
- `css/site.css`: the design and all three layouts
- `fonts/`: Grandstander and Work Sans (SIL Open Font License)
