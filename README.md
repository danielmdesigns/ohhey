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

## Links

- Intro call (Book a free call buttons): https://calendly.com/ohheydesign/intro
- Request form (Checkup, Deep Dive, Design on Call, custom strip, Say hello): Google Form with the plan preselected through `entry.1543016462`. If you rename a plan option in the form, update that button's link in `index.html` so the preselect still matches.
- Payment: sent by hand (Stripe payment link or invoice) after confirming the request.
