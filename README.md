# Jidoka Technologies website

The website for [jidokatechnologies.com](https://jidokatechnologies.com). It is plain HTML, CSS and JavaScript with no build step.

| File | Purpose |
| --- | --- |
| `index.html` | The main page: services, work, process, pricing, FAQ and contact |
| `privacy/index.html` | Privacy notice |
| `404.html` | Page shown for broken links |
| `style.css`, `script.js` | Styles, mobile menu and contact form |
| `images/`, `fonts/` | Logo, artwork, photos and the Schibsted Grotesk font (Open Font License) |

To preview it locally, run `python -m http.server 8000` in this folder and open <http://localhost:8000>.

Contact form messages are delivered by [Web3Forms](https://web3forms.com). The contact email appears in `index.html` (twice in the contact section, once in the form's `data-email`) and in `privacy/index.html`.
