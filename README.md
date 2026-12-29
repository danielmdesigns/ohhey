# OhHey!

Marketing site for **OhHey!**, Daniel Maldonado's design shop. Live at [ohhey.design](https://ohhey.design).

Plain HTML, CSS and a little vanilla JavaScript. No build step.

```
index.html   page markup
styles.css   design tokens + styles
main.js      mobile menu, FAQ accordion, testimonial carousel
work.html    work page (masonry grid + lightbox)
work.js      the list of work pieces, plus grid and lightbox logic
assets/      photo, work images, gradient backgrounds
CNAME        custom domain for GitHub Pages
```

## Adding work

Drop the image(s) in `assets/portfolio/` and add one line to the `WORK` list at the top of `work.js`.

## Before launch

Search `index.html` for `data-todo` and swap the `#` placeholders:

- `booking`: done (https://calendly.com/ohheydesign/intro)
- `checkup`: Stripe payment link ($99)
- `deepdive`: Stripe payment link ($250)
