# Dutch public transport infographic

A browser-based dashboard for exploring your Dutch public transport trips from
an NS travel-history export. It shows yearly trip and distance summaries,
charts, route and travel-time insights, and an optional comparison of NS train
subscriptions. Your journey file is processed in your browser and is not
uploaded to this site.

[Try it out](https://fokkoveegens.github.io/dutch-public-transport-infographic/).

![Screenshot](docs/img/screenshot.png)

## Using the dashboard

Use the UK and Dutch flags to switch between English (the default) and Dutch.

1. Download your travel history from Mijn NS (an `.xls`
   file). The dashboard includes steps for finding the export.
2. Drop the file onto the page or choose it from your device.
3. Select a year, or choose **All years**, to update the dashboard.
4. If some distances are missing, optionally estimate them using OpenStreetMap.
   The search uses public transport stops and stations, rather than unrelated
   places with the same name. Nearby matches within 1 km are treated as one
   location. If a stop cannot be found or has distinct matches, choose a
   location or add details (such as the city or street) and search again. You
   can also ignore a location to exclude its trips from this report, and
   include it again later.
5. Choose **Download summary image** to preview a shareable image. From the
   preview, download the PNG or share it directly if your browser supports
   sharing image files.

The summary image contains the selected year or years, total distance, trip
count, and the dashboard link. It does not include names, routes, or individual
trip details. Use **Load another file** to replace the current export, or
**Remove my data** to clear saved journey data and place lookups from this
browser.

## What the dashboard shows

- Trips, total and average distance for the selected period.
- Monthly kilometres by transport type, and train distance by travel class.
- Check-in hours, weekday and hour patterns, trip insights, and most-travelled
  routes.
- An optional estimate for trips without a known distance. Train distances use
  NS tariff-distance data; estimates for other trips use straight-line
  distances between stops found through OpenStreetMap's Nominatim service.
- An optional comparison of NS train subscription costs with the fares in the
  export, for business (NS-Business Card) subscriptions by default, or for
  personal (NS Flex) subscriptions.

## Privacy

Trip data is parsed and analysed locally in your browser. The dashboard saves
the trip details needed for its views, ignored-row details and location-ignore
choices in browser local storage so the data is available when you return.
Cardholder names and card numbers are not stored. Removing your data clears the
saved trips, ignored rows and choices, and geocoding cache from that browser.
Your language choice is saved separately and is not removed with journey data.

If you choose to estimate missing distances, stop names and any location details
you submit for a refined search are sent to Nominatim
for lookup; journey dates, times, fares, and card details are not sent. Sharing
the summary image with another app sends that image through the app you choose.
Do not commit personal journey exports or analysis outputs to this repository.

The published site uses [Umami Cloud](https://umami.is/) for cookieless visit
statistics. Umami does not use cookies or browser storage. It receives page
visit details such as the page address (without query string or fragment), page
title, referrer, browser, device type, screen size, language, and approximate
location derived from the IP address; Umami does not keep the IP address in its
analytics records.
Journey files, trip data, place lookups, and summary images are never sent to
Umami, and no custom events are tracked. Tracking is skipped when the browser
sends a Do Not Track signal and when the site runs anywhere other than
`fokkoveegens.github.io`.

This site is not affiliated with NS. Distances, estimates, and cost comparisons
may be incomplete or inaccurate; see the disclaimer on the dashboard.

## Technical details

See [docs/technical-details.md](docs/technical-details.md) for local setup,
tests, and reference data update instructions.

## License

This project is licensed under the [MIT License](LICENSE).
