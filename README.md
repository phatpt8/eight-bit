# Eight Bit Playground

Turn a photo into a pixel-art wallpaper, experiment with motion, and download a still or looping GIF. Photos are processed locally in your browser.

[Open Eight Bit Playground](https://phatpt8.github.io/eight-bit/)

![Wallpaper editor with preview and settings](docs/screenshot.png)

## Features

### Pocket pet

Choose a dog, chicken, cat, owl, rabbit, mouse, dolphin, or horse and care for them with food, play, cleaning, and medicine. Each animal has its own home, care rhythm, favorite food, and day/night habits. Pick Gentle, Steady, or Lively for each new friend; higher challenges require care more often and bring more surprises. You can change a friend’s challenge later. Pets grow from young to grown-up after three days and become old after ten days; their markings and movements change with age, and they always remain your friend. Awake pets explore their home and make messes at unpredictable times, leaving each one where it happened until cleaned. Care actions have age-specific animations. Each game season lasts seven days and the weather changes every six hours; each friend has favorite and tricky weather. Tricky weather can occasionally make a pet feel unwell. Each friend can go into its own shelter, lowering the chance of weather-related illness; food and cleaning remain important. Clean the oldest mess within 45 minutes to prevent illness. The combined food and hydration meter shows whichever need is lower. Older saves start as young on Steady. The simulation applies at most four hours of needs and surprises when you return, while age follows calendar time.

The small, versioned pet save uses [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) with transactional updates. Existing localStorage saves are copied safely on first visit, with the original retained as a backup. If IndexedDB is unavailable before migration, the app can use localStorage; if an existing IndexedDB save cannot be opened, it avoids restoring a stale backup and works in memory with a notice. Progress stays in this browser on this device: clearing site data or closing private browsing can remove it. There is no account or cross-device sync. The app writes care actions immediately and checkpoints time-based changes every five minutes.

### Space explorer

Visit eight orbiting planets, discover facts, and unlock a randomized quiz. The editor, builder, explorer, and Pocket Pet support English, German, and Vietnamese.

### Story builder

Start by building a world, then open the optional story section below the editor to turn worlds into a picture book of up to twelve pages. Give the book a title, choose an optional story idea, arrange characters and scenery, and write words for each page. Add, copy, reorder, and remove pages; each page keeps its own scene and animation settings. Presentation mode opens with an illustrated cover, displays each page with its words and page markers, and finishes with a read-again option. Fullscreen is optional.

Stories save in this browser on this device. Clearing site data or using private browsing can remove them; use **Save story file** to keep a backup or share an editable JSON file with another Story Builder user, who can open it with **Open story file**. An unreadable existing save is left untouched, and a valid imported story replaces the current one only after confirmation.

The world builder offers draggable objects, keyboard-accessible move buttons, a reset for the current world, animated scenes, thought bubbles, PNG and looping GIF export. Reset restores the starting scene while keeping story text and other pages. Settings are grouped into home and town, nature, magic and adventure, and showtime, with illustrated previews. New places include a cozy home, classroom, village, garden, snowy woods, desert, crystal cave, and treasure island, alongside the existing landscapes. Characters include wizards, witches, kings, queens, unicorns, knights, princesses, dragons, donkeys, fairies, robots, foxes, rabbits, and dolphins. Pages respect reduced-motion settings by default.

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

Run the care-model checks with `node --test tests/*.test.mjs`.

The site is built with Gatsby, React, Three.js, gifenc, and the Agentic Design foundation provider. See [field notes](AGENTIC_DESIGN_NOTES.md) for observations from applying Agentic Design.

## Artwork credits

The default pool includes public-domain works: [South Wind, Clear Sky](https://commons.wikimedia.org/wiki/File:Red_Fuji_southern_wind_clear_morning.jpg) and [The Lake at Hakone](https://commons.wikimedia.org/wiki/File:The_lake_of_Hakone_in_the_Segami_province.jpg) by Katsushika Hokusai; [Sailing Boats, Morning](https://commons.wikimedia.org/wiki/File:Sailing_Boats,_Morning,_Hiroshi_Yoshida.jpg) by Hiroshi Yoshida; and [Evening Moon at Ryogoku Bridge](https://commons.wikimedia.org/wiki/File:Evening_moon_at_Ryogoku_Bridge_LCCN2008661032.jpg) and [The Moon-Viewing Promontory](https://commons.wikimedia.org/wiki/File:Clevelandart_1985.320.jpg) by Utagawa Hiroshige. Pixel Valley is an original illustration.

## License

The application source is licensed under the [MIT License](LICENSE). Historical artworks in the default pool have their own public-domain status as linked above; third-party dependencies have their own licenses.

The Nyan Cat still frame comes from [nyan.cat](https://www.nyan.cat/) and is © Christopher Torres. It is not covered by this project’s MIT license. The preview uses a still frame of the original GIF; the original GIF animation and music are not included in the exported wallpaper.
