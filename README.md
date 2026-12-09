# Aarav & Meera · Wedding Invitation

Open `public/invitation.html` directly in a browser. The invitation packages its styles, interactions, photographs, artwork, fonts, and sample instrumental track in this file. Only the Google Maps links need a connection.

To preview through Next.js, run `npm run dev` and open `http://localhost:3000`. The `/invite` address serves the same HTML file. Use `npm run build` and `npm start` for a production preview.

## Personalize the invitation

The `wedding` object near the end of `public/invitation.html` contains the names, parents, family sign-off, date, venue, and individual event details. Use ISO 8601 dates with a UTC offset, such as `2027-02-14T18:00:00+05:30`. Update the Baraat & Pheras event date along with the main wedding date. Set `mapsUrl` to the supplied Google Maps link. An empty value lets Google Maps find the venue from its configured address.

The Rambagh Palace map is rendered from [OpenStreetMap data](https://www.openstreetmap.org/copyright) and embedded in the HTML. When changing the venue, update `mapPreview` with the new map and marker position, or clear it to show the venue address and directions on their own.

The three gallery images currently show the project’s fictional couple. Replace the `photos` entries with embedded image data URLs, descriptive alternative text, and short captions. The first image appears in the gold arch above the names.

Set `music.mp3` to an embedded `data:audio/mpeg;base64,…` URL for your wedding track, or set `music.youtube` to a YouTube link to show the “Our song” button. With both values empty, the invitation plays the existing sample instrumental. Clear `music.sample` to omit that track.
