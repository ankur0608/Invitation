# Aarav & Meera · Wedding Invitation

## Sharing a link

The storybook is available at `/`, `/invite`, and `/storybook.html`. Use `/index.html` for the emerald invitation and `/invitation.html` for the classic invitation.

Guests can share the storybook from the cover or the footer. WhatsApp opens a draft. Copy link uses the clipboard or selects the URL for manual copying. More apps opens the device share menu where available.

The storybook reads its public link, title, and message from the Open Graph tags in `public/storybook.html`. Local previews also share this public link. If the site moves, update the absolute URLs in `og:url`, `og:image`, and `twitter:image`. The storybook uses the classic invitation photo for link previews.

Messaging apps need a public HTTPS address to fetch the preview. Next.js serves the title and an absolute link to the matching preview in the initial HTML. The emerald and classic images are `public/images/aarav-meera.jpg` and `public/images/aarav-meera-classic.jpg`. If a reverse proxy hides the public hostname, set `INVITATION_ORIGIN` to the public origin, including `https://`. For hosting without Next.js, use absolute HTTPS URLs for `og:image` and `twitter:image` and publish the JPEG with the HTML.

Edit `WEDDING` in `public/index.html` to customize the emerald invitation. The root `index.html` is a separate standalone copy. When changing the names, date, or photos, also update the preview JPEG and the title and description tags in the HTML files. Link previews are read before JavaScript runs.

## Original invitation

Open `public/invitation.html` directly in a browser. The invitation packages its styles, interactions, photographs, artwork, fonts, and sample instrumental track in this file. Only the Google Maps links need a connection.

To preview through Next.js, run `npm run dev` and open `http://localhost:3000`. The `/invite` address serves the same HTML file. Use `npm run build` and `npm start` for a production preview.

## Personalize the invitation

The `wedding` object near the end of `public/invitation.html` contains the names, parents, family sign-off, date, venue, and individual event details. Use ISO 8601 dates with a UTC offset, such as `2027-02-14T18:00:00+05:30`. Update the Baraat & Pheras event date along with the main wedding date. Set `mapsUrl` to the supplied Google Maps link. An empty value lets Google Maps find the venue from its configured address.

The Rambagh Palace map is rendered from [OpenStreetMap data](https://www.openstreetmap.org/copyright) and embedded in the HTML. When changing the venue, update `mapPreview` with the new map and marker position, or clear it to show the venue address and directions on their own.

The three gallery images currently show the project’s fictional couple. Replace the `photos` entries with embedded image data URLs, descriptive alternative text, and short captions. The first image appears in the gold arch above the names.

Set `music.mp3` to an embedded `data:audio/mpeg;base64,…` URL for your wedding track, or set `music.youtube` to a YouTube link to show the “Our song” button. With both values empty, the invitation plays the existing sample instrumental. Clear `music.sample` to omit that track.
