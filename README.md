# Jidoka Technologies website

The website for [jidokatechnologies.com](https://jidokatechnologies.com). It is plain HTML, CSS and JavaScript with no build step.

| File | Purpose |
| --- | --- |
| `index.html` | The main page, based on [emmanuelademuwagun.org/company](https://www.emmanuelademuwagun.org/company/) |
| `about/index.html` | Company profile |
| `terms/index.html` | Terms of use |
| `privacy/index.html` | Privacy notice |
| `404.html` | Page shown for broken links |
| `style.css`, `script.js` | Shared styles, mobile menu, animations and contact form, copied from the same site |
| `images/` | Logos, photos and the link preview image |
| `fonts/` | Font from the previous design, no longer used |

To preview it locally, run `python -m http.server 8000` in this folder and open <http://localhost:8000>.

The Inter font, Font Awesome icons and hero photo load from Google Fonts, cdnjs and Unsplash. If that changes, update `privacy/index.html`.

Contact form messages are delivered by [Web3Forms](https://web3forms.com). The contact email appears in `index.html`, `script.js` and the `about`, `terms`, `privacy` and `404.html` pages.

The header and footer are repeated in every page, so change them in all of them.
