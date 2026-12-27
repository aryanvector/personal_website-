# Aryan Sen Â· Portfolio

**Building AI You Can Trace**  
*From Source to Answer*

I build tools that let people check where an answer came from. This portfolio follows the work from a question about Parliament to the records behind an answer, then into IT support and link analytics.

![Aryan Sen under the gold spotlight beside the portfolio headline](docs/screenshots/home.jpg)

## Selected work

### [JanSansad](https://github.com/aryanvector/JanSansad)

Ask a question in either of two languages and follow citations back to records from the Lok Sabha and Rajya Sabha.

![JanSansad project card with a view of the Parliament chamber](docs/screenshots/jansansad.jpg)

### [Corporate Decoder](https://github.com/aryanvector/corporate-decoder-agentic-rag)

See how an IT assistant checks internal guides, retries a search and identifies when it consults the web.

![Corporate Decoder project card showing a VPN support conversation](docs/screenshots/decoder.jpg)

### [CutLink](https://github.com/aryanvector/CutLink)

Create a short link and explore which devices and referring sites brought people to it.

![CutLink project card showing the analytics dashboard](docs/screenshots/cutlink.jpg)

## Portfolio tour

| About | Journey |
| --- | --- |
| ![Portrait and background story](docs/screenshots/about.jpg) | ![Education timeline](docs/screenshots/journey.jpg) |
| **Projects during my degree** | **Skills** |
| ![College projects and engineering decisions](docs/screenshots/degree.jpg) | ![Skills in the scrolling credits](docs/screenshots/credits.jpg) |

<details>
<summary>Mobile homepage</summary>

<img src="docs/screenshots/mobile.jpg" alt="Mobile layout with portrait above the headline" width="330">

</details>

## Run locally

Use Node.js 24 and npm. To get a local copy, run the following commands.

```sh
git clone https://github.com/aryanvector/personal_website-.git
cd personal_website-
npm ci
npm run dev
```

Open the local URL printed by Vite. The portfolio is a static React app. Project links open the individual source repositories. The intro plays muted once, and **Replay with sound** restarts it with audio. Visitors who prefer reduced motion see a still portrait.

## Build and preview

```sh
npm run build
npm run preview
```

The build runs TypeScript checks and bundles the site into `dist/`. For a static deployment, use the repository root, the Vite preset, the build command `npm run build` and the output directory `dist`. The media paths assume the site is served at the domain root.

## Editing the portfolio

- [Portfolio content](src/portfolio.json) contains the headline, roles, project links, education, skills and contact details.
- [Components](src/components) implement the intro, project cards, timeline and credits with React, Framer Motion and Lenis.
- [Styles](src/styles.css) define the typography, lighting and responsive layout.
- [Public assets](public) include the hero video, its fallback portrait, the About photo and project images. Update their paths in the media and project entries when replacing files.
- [Screenshots](docs/screenshots) show the running site at 1440 Ã— 900 and 390 Ã— 844.

## Credits

Adapted from [Balbir Yadavâ€™s Cinematic Portfolio](https://github.com/Yadavbalbir/cinematic-portfolio) under the [MIT license](LICENSE).
