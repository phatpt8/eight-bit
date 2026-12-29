# Eight Bit Wallpaper Lab

Turn a photo into a pixel-art wallpaper, experiment with motion, and download a still or looping GIF. Photos are processed locally in your browser.

[Open the wallpaper lab](https://phatpt8.github.io/eight-bit/)

![Wallpaper editor with preview and settings](docs/screenshot.png)

## Features

### Pocket pet

Choose a dog, chicken, cat, owl, rabbit, mouse, or horse and care for them with food, play, cleaning, and medicine. Each animal has its own care rhythm, a favorite food, and day/night habits; the owl prefers nighttime. Pet progress is saved separately for each animal on this device. The simulation applies at most four hours of change when you return, and pets are never lost for being away.

The small, versioned save uses [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage): it persists between visits in the same browser, but clearing site data or closing private browsing can remove it. If storage is unavailable, the page still works for the current visit and shows a notice. There is no account or cross-device sync.

### Space explorer

Visit eight orbiting planets, discover facts, and unlock a randomized quiz. The editor, builder, explorer, and Pocket Pet support English, German, and Vietnamese.

### World builder

Choose a wheat field, beach, mountain, city, morning city, office, theater stage, boxing ring, or outer-space scene; add and arrange up to twenty original pixel characters and vehicles. Drag them in the preview or select one and use the move buttons. Choose characters, vehicles, animals, plants, and tools from labeled categories. Objects have playful animations, and traffic lights can be turned on or off. Flowers attract butterflies, sheep hop over puddles, and a spaceship above a cow makes a gentle beam. Download a 1920 × 1080 PNG or a 480 × 270 GIF. The builder respects reduced-motion settings and offers an animation toggle.

### Photo editor

- Upload an image, frame it with crop controls or drag the preview, and adjust pixel scale and color depth.
- Choose from still, shimmer, brightness pulse, sunbeam sweep, floating stars, Matrix rain, drifting clouds, floating bubbles, and pixel hearts; control the intensity and speed or use fullscreen.
- Export a PNG or a 480 × 270 looping GIF (100 frames; loop duration varies from 5 to 20 seconds with speed). GIF encoding runs in the browser and can take time on slower devices.
- Start with a randomly selected artwork and its settings, or choose another default image. Motion is disabled initially when the system requests reduced motion.

## Run locally

Requires Node.js 24 and npm. The Agentic Design foundation provider is pinned to a public repository snapshot.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Open the local Gatsby URL shown in the terminal. For a production build matching GitHub Pages:

```sh
npm run build
npm run serve
```

Run the care-model checks with `node --test tests/pocket-pet.test.mjs`.

The site is built with Gatsby, React, Three.js, gifenc, and the Agentic Design foundation provider. See [field notes](AGENTIC_DESIGN_NOTES.md) for observations from applying Agentic Design.

## Artwork credits

The default pool includes public-domain works: [South Wind, Clear Sky](https://commons.wikimedia.org/wiki/File:Red_Fuji_southern_wind_clear_morning.jpg) and [The Lake at Hakone](https://commons.wikimedia.org/wiki/File:The_lake_of_Hakone_in_the_Segami_province.jpg) by Katsushika Hokusai; [Sailing Boats, Morning](https://commons.wikimedia.org/wiki/File:Sailing_Boats,_Morning,_Hiroshi_Yoshida.jpg) by Hiroshi Yoshida; and [Evening Moon at Ryogoku Bridge](https://commons.wikimedia.org/wiki/File:Evening_moon_at_Ryogoku_Bridge_LCCN2008661032.jpg) and [The Moon-Viewing Promontory](https://commons.wikimedia.org/wiki/File:Clevelandart_1985.320.jpg) by Utagawa Hiroshige. Pixel Valley is an original illustration.

## License

The application source is licensed under the [MIT License](LICENSE). Historical artworks in the default pool have their own public-domain status as linked above; third-party dependencies have their own licenses.

The Nyan Cat still frame comes from [nyan.cat](https://www.nyan.cat/) and is © Christopher Torres. It is not covered by this project’s MIT license. The preview uses a still frame of the original GIF; the original GIF animation and music are not included in the exported wallpaper.
