# The Beauty of Bootstrap

> An interactive, single-page showcase that demonstrates how beautiful and powerful **Bootstrap 5.3** is — built using nothing but Bootstrap.

![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?logo=bootstrap&logoColor=white)
![Bootstrap Icons](https://img.shields.io/badge/Icons-1.11.3-7952B3?logo=bootstrap&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)
![No build step](https://img.shields.io/badge/build-none-blue)

This project is a love letter to Bootstrap. Every section — the layout, the components, the responsiveness — is powered by Bootstrap's grid, components and utility classes. The only custom code is a tiny CSS file for gradients and gentle animations, plus a small JavaScript file that wires up Bootstrap's own plugins.

## ✨ Highlights

- **Animated hero** with a brand-color gradient, animated stat counters and a "browser" mockup made entirely of Bootstrap cards.
- **🌙 Dark mode toggle** powered by Bootstrap 5.3 color modes (`data-bs-theme`) — one click flips the whole page. The choice is remembered via `localStorage` and respects the system preference.
- **Live 12-column grid demo** that rearranges as you resize the window, with a copy-to-clipboard code snippet.
- **Components in action:** buttons, badges, alerts, modal, offcanvas, toast, tooltips, popovers, tabs, list groups, progress bars and spinners.
- **Showcase section** with a fading carousel, a profile card and a pricing card.
- **FAQ accordion** and a **validated contact form** using Bootstrap's form controls and validation styles.
- **Scrollspy navbar, back-to-top button** and subtle scroll-reveal animations.
- **Accessibility-minded:** ARIA labels throughout and `prefers-reduced-motion` support.

## 🧱 Tech stack

| Layer       | Technology                                  |
|-------------|---------------------------------------------|
| Framework   | [Bootstrap 5.3.3](https://getbootstrap.com) (via CDN, with SRI hashes) |
| Icons       | [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com) |
| Custom code | ~120 lines of CSS, ~120 lines of vanilla JS |
| Build step  | None — it's just static files               |

## 📁 Project structure

```
TheBeautyOfBootstrap/
├── index.html              # The complete showcase page
├── assets/
│   ├── css/custom.css      # Minimal polish: gradients & animations
│   └── js/custom.js        # Theme toggle, counters, scroll effects
└── README.md
```

## 🚀 Getting started

No installation, no build tools — just open the file.

**Option A — double-click**

Open `index.html` in any modern browser.

**Option B — local server** (recommended, avoids any file-path quirks)

```bash
# Python 3
python -m http.server 8080

# or Node
npx serve
```

Then visit <http://localhost:8080>.

## 🎨 Customizing

- **Colors & gradients:** edit the gradient definitions and `--bs-*` variables used in `assets/css/custom.css`.
- **Content:** all copy lives in `index.html`.
- **Behavior:** the small extras (theme toggle, counters, reveal-on-scroll) are in `assets/js/custom.js`.

Because the page leans on Bootstrap's CSS variables (e.g. `--bs-primary`, `--bs-primary-bg-subtle`), restyling is mostly a matter of overriding those variables.

## 📄 License

Released under the [MIT License](https://opensource.org/licenses/MIT). Bootstrap and Bootstrap Icons are likewise MIT-licensed by the [Bootstrap team](https://github.com/twbs).

---

Built with ❤️ and [Bootstrap 5.3](https://getbootstrap.com).
