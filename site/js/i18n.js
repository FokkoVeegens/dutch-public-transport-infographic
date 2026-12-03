const LOCALES = { en: 'en-GB', nl: 'nl-NL' };

const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  nl: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
};

const WEEKDAYS = {
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  nl: ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'],
};

export function localeFor(language) {
  if (!Object.hasOwn(LOCALES, language)) throw new Error(`Unsupported language: ${language}`);
  return LOCALES[language];
}

export function formatNumber(language, n, digits = 0) {
  return n.toLocaleString(localeFor(language), { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function formatEuro(language, n, digits = 0) {
  return n.toLocaleString(localeFor(language), {
    style: 'currency', currency: 'EUR', minimumFractionDigits: digits, maximumFractionDigits: digits,
  });
}

export function monthsFor(language) {
  localeFor(language);
  return MONTHS[language];
}

export function weekdaysFor(language) {
  localeFor(language);
  return WEEKDAYS[language];
}

const tripCount = (language, n) => language === 'nl'
  ? `${formatNumber(language, n)} ${n === 1 ? 'reis' : 'reizen'}`
  : `${formatNumber(language, n)} trip${n === 1 ? '' : 's'}`;

const stopCount = (language, n) => language === 'nl'
  ? `${formatNumber(language, n)} ${n === 1 ? 'stopnaam' : 'stopnamen'}`
  : `${formatNumber(language, n)} stop name${n === 1 ? '' : 's'}`;

const seconds = (language, n) => language === 'nl'
  ? `${formatNumber(language, n)} ${n === 1 ? 'seconde' : 'seconden'}`
  : `${formatNumber(language, n)} second${n === 1 ? '' : 's'}`;

const MESSAGES = {
  en: {
    title: 'My Dutch public transport year',
    language: 'Language',
    githubLabel: 'View this project on GitHub',
    tagline: 'Turn your NS journey history into an overview. Your file is processed in this browser and never uploaded to any server or service. This page is not related to NS in any way.',
    guideHeading: 'How to get your journey data',
    guide1: 'This page requires you to have a <strong>Mijn NS</strong> account. If you do not have one yet, click the <strong>Activate your account</strong> button on <a href="https://www.ns.nl/en/mijnnszakelijk/login/">https://www.ns.nl/en/mijnnszakelijk/login/</a>.',
    guide2: 'Open <a href="https://www.ns.nl/en/mijnnszakelijk/login/">https://www.ns.nl/en/mijnnszakelijk/login/</a> in your browser.',
    guide3: 'Click <strong>Cardholder</strong> (employee).',
    guide4: 'Log in.',
    guide5: 'Click <strong>Travel history</strong>.',
    guide6: 'Select a date range, for example <strong>01-01-2026 - 01-12-2026</strong>.',
    guide7: 'Click <strong>View trips and transactions</strong>.',
    guide8: 'Click the <strong>Download to Excel</strong> button at the top-right.',
    guide9: 'Upload the Excel file to this page.',
    loadHeading: 'Load your journey export',
    dropTitle: 'Drop your <strong>.xls</strong> file here or click to choose',
    dropHint: 'The export from your travel history (.xls, .xlsx or .csv). It stays on your device.',
    privacyNote: "Trip details needed for the dashboard and ignored-row report (date, time, product, from, to, fare), and your ignore choices, are kept in this browser's local storage. Card numbers and cardholder names are not stored. You can remove the data at any time. For visit statistics, this site uses Umami Cloud without cookies. Umami receives the page address, referrer, browser, device type, screen size, language, and an approximate location derived from your IP address (Umami does not keep the IP address in its statistics). No journey data is sent to Umami.",
    savingsLink: 'See the comparison ↓',
    closeBanner: 'Hide this message',
    year: 'Year',
    shareButton: 'Download summary image',
    replaceFile: 'Load another file',
    clearData: 'Remove my data',
    summaryTitle: 'Your summary image',
    summaryAlt: 'Summary of the selected period, total distance and number of trips',
    downloadImage: 'Download image',
    shareImage: 'Share image',
    close: 'Close',
    trips: 'Trips',
    totalDistance: 'Total distance',
    averageDistance: 'Average distance',
    missingDistances: 'Missing distances',
    estimateWithOsm: 'Estimate with OpenStreetMap',
    cancel: 'Cancel',
    monthlyHeading: 'Kilometres per month',
    monthlyNote: 'Stacked by transport type. Trips without a known distance are not included.',
    monthlyAria: 'Kilometres per month by transport type',
    classHeading: '1st or 2nd class',
    classAria: 'Train kilometres per month by class',
    hoursHeading: 'Favourite hours to travel',
    hoursNote: 'Trips by check-in hour.',
    hoursAria: 'Trips by check-in hour',
    rhythmHeading: 'Week rhythm',
    rhythmNote: 'Check-ins per weekday and hour. Darker means more trips.',
    insightsHeading: 'Insights',
    routesHeading: 'Top routes',
    route: 'Route',
    type: 'Type',
    km: 'Km',
    savingsEyebrow: 'Money-saving check',
    savingsTitle: 'Could a train subscription save you money?',
    savingsGroups: 'Subscription type',
    businessOffers: 'Business (NS-Business Card)',
    personalOffers: 'Personal (NS Flex)',
    compareOptions: 'Compare all NS options',
    option: 'Option',
    perMonth: 'Per month',
    estimatedCost: 'Estimated cost',
    difference: 'Difference',
    footerSources: 'Train distances are NS tariff distances based on <a href="https://www.rijdendetreinen.nl/open-data/treinstations">station</a> and <a href="https://www.rijdendetreinen.nl/open-data/tariefafstanden">tariff-distance</a> open data from Rijden de Treinen. Optional estimates use <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a> via Nominatim.',
    disclaimer: 'This site is provided for informational purposes only. Information, estimates and calculations may be incomplete or inaccurate. Use this site at your own risk. To the fullest extent permitted by applicable law, the site owner accepts no liability for any loss or damage arising from the use of, or reliance on, information provided on this site.',

    allYears: 'All years',
    dataInfo: ({ count, fileName, imported }) => `${formatNumber('en', count)} trips loaded${fileName ? ` from ${fileName}` : ''}${imported ? ` on ${imported}` : ''}`,
    travelDays: ({ count }) => `on ${formatNumber('en', count)} travel day${count === 1 ? '' : 's'}`,
    straightLineNote: ({ distance }) => `incl. ${distance} km straight-line estimate`,
    noDistance: ({ count }) => `${tripCount('en', count)} without distance`,
    basedOnTrips: ({ measured, total }) => `based on ${formatNumber('en', measured)} of ${formatNumber('en', total)} trips`,
    perTrip: 'per trip',
    fileError: ({ fileName, detail }) => `Could not read "${fileName}": ${detail}`,
    fileUnexpected: ({ detail }) => detail,
    noWorksheet: 'The workbook has no readable first worksheet.',
    invalidHeaders: 'This file does not look like an NS journey export: the "Datum" and "Product" columns were not found.',
    noJourneys: 'No journeys were found in this file.',
    unsavedFormula: 'A formula has no saved result. Recalculate and save the workbook, then try again.',
    clearConfirmation: 'Remove your journey data and cached place lookups from this browser?',
    referenceError: 'The station reference data could not be loaded. Open this page through a web server (not as a local file) and try again.',
    summaryCreateError: ({ detail }) => `Could not create your summary image: ${detail}`,
    summaryShareError: ({ detail }) => `Could not share your summary image: ${detail}`,
    summaryDisplayError: 'Could not display your summary image.',
    summaryCanvasError: 'Your browser could not create the summary image.',
    estimateDescription: ({ unknown, stops }) => `No known distance for ${tripCount('en', unknown)}, mostly bus, tram and metro: NS tariff distances only cover train stations. `
      + `You can estimate these as straight-line distances by looking up ${stopCount('en', stops)} at OpenStreetMap (Nominatim). `
      + 'Only the stop names are sent. Dates, times, fares and card details stay on your device. '
      + `To respect OpenStreetMap's usage policy, this runs at one lookup per second (about ${seconds('en', stops)}).`,
    estimateLookup: ({ stops }) => `Look up ${stopCount('en', stops)}`,
    estimateUnknown: ({ unknown }) => `Distance still unknown for ${tripCount('en', unknown)}: the stations or stops could not be located.`,
    ignoredUnknownRows: ({ count }) => `${formatNumber('en', count)} ${count === 1 ? 'row was' : 'rows were'} ignored because an origin or destination contains "Onbekend". ${count === 1 ? 'It is' : 'They are'} excluded from all calculations.`,
    ignoredSelectedRows: ({ count }) => `${formatNumber('en', count)} ${count === 1 ? 'row was' : 'rows were'} excluded from this report because you chose to ignore a location.`,
    unknownDate: 'Unknown date',
    clarifyLocation: ({ name }) => `Clarify location: ${name}`,
    missingLocation: 'Missing origin or destination',
    locationAmbiguous: 'Multiple stops were found. Choose a match, or add details and search again.',
    locationNotFound: 'No matching public transport stop was found. Add a city, street or stop name and search again.',
    locationNeedsStopLookup: 'Previous matches could not be verified as stops. Search again to check OpenStreetMap.',
    locationMatches: 'Possible locations',
    locationChoose: 'Choose a location',
    locationDetails: 'More specific location (sent to OpenStreetMap)',
    locationSearch: 'Search again',
    ignoreLocation: 'Ignore',
    includeLocation: ({ name }) => `Include ${name} again`,
    estimateProgress: ({ done, total }) => `Looked up ${formatNumber('en', done)} of ${formatNumber('en', total)}…`,
    estimateRetry: ({ wait }) => `OpenStreetMap is busy, trying again in ${seconds('en', wait)}…`,
    estimateError: ({ detail }) => `Estimating distances stopped: ${detail}`,
    lookupNetwork: 'OpenStreetMap could not be reached. Check your internet connection, or try again later: OpenStreetMap may be limiting requests.',
    lookupRateLimit: 'OpenStreetMap is limiting requests right now. The stops found so far are saved; try again in a few minutes to look up the rest.',
    lookupHttp: ({ status }) => `OpenStreetMap lookup failed (HTTP ${status}).`,
    lookupResponse: 'OpenStreetMap sent an unexpected response.',
    chartError: 'The chart library could not be loaded.',
    tooltipTotal: ({ distance }) => `Total: ${distance} km`,
    hourAxis: 'Hour of check-in',
    hoursUntimed: ({ count }) => `Trips by check-in hour. Not shown: ${tripCount('en', count)} without a check-in time in the export (typically bus, tram and metro).`,
    heatmapTitle: ({ weekday, hour, count }) => `${weekday} ${hour}:00 – ${tripCount('en', count)}`,
    noTrips: 'No trips in this period.',
    trainCount: ({ count }) => `${formatNumber('en', count)} train trip${count === 1 ? '' : 's'}`,
    monthsCount: ({ count }) => `${formatNumber('en', count)} month${count === 1 ? '' : 's'}`,
    firstClassLine: ({ count, spend, peak }) => `${formatNumber('en', count)} of these trips were in 1st class (${spend}, ${formatNumber('en', peak)} at peak times). They are priced as 1st class for every option.`,
    savingRoute: ({ a, b }) => ` for ${a} ↔ ${b}`,
    savingBanner: ({ saving, name }) => `You could save about <strong>${saving} per year</strong> with ${name}.`,
    savingBannerNone: 'We checked the NS subscriptions against your trips: paying the full fare is cheapest for you.',
    savingBannerNoneBusiness: 'We checked the NS business subscriptions against your trips: paying the full fare is cheapest for you.',
    savingAmount: 'Estimated saving',
    perYear: 'per year',
    suggestion: ({ link, route }) => `Suggestion: ${link}${route}`,
    savingPitch: ({ description, trips, period, baseline, total, fees, saving }) => `${description} Your ${trips} over ${period} cost ${baseline} at full fare. With this subscription they would have cost about ${total}, including ${fees} in fees: <strong>${saving} less</strong>.`,
    peakNote: ({ share, firstClass }) => `${share}% of your train trips were at peak times, when most discounts don't apply. ${firstClass}`,
    noSuggestion: 'No subscription suggested',
    noSuggestionPitch: ({ trips, period }) => `None of the NS options would make your ${trips} over ${period} meaningfully cheaper. Paying the full fare is the cheapest option for this travel pattern.`,
    peakOnly: ({ share, firstClass }) => `${share}% of your train trips were at peak times. ${firstClass}`,
    baselineOption: 'No subscription (full fare)',
    best: 'Best',
    fareUnits: ({ count }) => `${formatNumber('en', count)} fare unit${count === 1 ? '' : 's'}`,
    validFrom: ({ date }) => ` valid from ${date}`,
    validUntil: ({ date }) => ` valid until ${date}`,
    savingsNote: ({ validFrom, source, business }) => `Estimate based on the train fares in your export, assuming they are full fares, and on NS prices${validFrom} (${source}). Subscription fees are counted for every month of the period. `
      + (business
        ? 'Amounts are excl. VAT, like on an NS-Business Card invoice. Subscriptions are 2nd class unless named 1st class; other 1st class trips use the NS 1st class prices for each subscription. Traject op Maat, NS-Business Collectief and Intercity direct Altijd Toeslagvrij are not included. '
        : 'Amounts include 9% VAT. The subscriptions are 2nd class; 1st class trips use the NS 1st class prices for each subscription. ')
      + 'Public holidays, companion discounts and other carriers are not taken into account. '
      + 'If your employer pays for your travel or provides a business card, check with them before changing anything.',
    secondClass: '2nd class',
    firstClass: '1st class',
    classTrainDetail: ({ share, distance }) => `${share}% of train trips · ${distance} km`,
    classFirstDetail: ({ share, distance, peak }) => `${share}% of train trips · ${distance} km · ${peak}% at peak times`,
    classNoFirst: 'No 1st class trips in this period',
    classPaidExtra: 'Paid extra for 1st class',
    classExtraDetail: ({ matched }) => `excl. VAT, compared with your own 2nd class fares on the same route at the same time of day${matched}`,
    classMatched: ({ matched, total }) => ` (${formatNumber('en', matched)} of ${formatNumber('en', total)} trips)`,
    trainKm: 'Train km',
    modeTrain: 'Train',
    modeBus: 'Bus/tram/metro',
    busiestMonth: 'Busiest month',
    kmTravelled: ({ distance }) => `${distance} km travelled`,
    favouriteDay: 'Favourite day',
    tripsOf: ({ count, total }) => `${formatNumber('en', count)} of ${formatNumber('en', total)} trips`,
    favouriteHour: 'Favourite hour',
    checkins: ({ count }) => `${formatNumber('en', count)} check-in${count === 1 ? '' : 's'}`,
    peakHourTravel: 'Peak-hour travel',
    peakHourDetail: 'of timed trips start on weekdays 06:30–09:00 or 16:00–18:30',
    longestTrip: 'Longest trip',
    timeInTransit: 'Time in transit',
    hoursUnit: 'h',
    transitDetail: ({ count, speed }) => `check-in to check-out over ${tripCount('en', count)}${speed}`,
    averageSpeed: ({ speed }) => ` · avg ${speed} km/h`,
    travelDaysHeading: 'Travel days',
    tripsPerDay: ({ count }) => `${count} trips per travel day`,
    placesVisited: 'Places visited',
    distinctStops: 'distinct stations and stops',
    faresExVat: 'Fares (excl. VAT)',
    perKm: ({ amount }) => `≈ € ${amount} per km`,
    pricedTrips: ({ count }) => `${formatNumber('en', count)} priced trip${count === 1 ? '' : 's'}`,
    shareAllYears: ({ years }) => `All years (${years})`,
  },
  nl: {
    title: 'Mijn Nederlandse OV-jaar',
    language: 'Taal',
    githubLabel: 'Bekijk dit project op GitHub',
    tagline: 'Maak een overzicht van je NS-reishistorie. Je bestand wordt in deze browser verwerkt en nooit naar een server of dienst geüpload. Deze pagina is op geen enkele manier verbonden aan NS.',
    guideHeading: 'Zo kom je aan je reisgegevens',
    guide1: 'Voor deze pagina heb je een <strong>Mijn NS</strong>-account nodig. Heb je dat nog niet, klik dan op <strong>Account activeren</strong> op <a href="https://www.ns.nl/mijnnszakelijk/login/">https://www.ns.nl/mijnnszakelijk/login/</a>.',
    guide2: 'Open <a href="https://www.ns.nl/mijnnszakelijk/login/">https://www.ns.nl/mijnnszakelijk/login/</a> in je browser.',
    guide3: 'Klik op <strong>Kaarthouder</strong> (medewerker).',
    guide4: 'Log in.',
    guide5: 'Klik op <strong>Reishistorie</strong>.',
    guide6: 'Selecteer een datumbereik, bijvoorbeeld <strong>01-01-2026 - 01-12-2026</strong>.',
    guide7: 'Klik op <strong>Reizen en transacties bekijken</strong>.',
    guide8: 'Klik rechtsboven op de knop <strong>Downloaden naar Excel</strong>.',
    guide9: 'Upload het Excel-bestand naar deze pagina.',
    loadHeading: 'Laad je reisoverzicht',
    dropTitle: 'Sleep je <strong>.xls</strong>-bestand hierheen of klik om het te kiezen',
    dropHint: 'De export van je reishistorie (.xls, .xlsx of .csv). Het bestand blijft op je apparaat.',
    privacyNote: 'De reisgegevens die nodig zijn voor het dashboard en het overzicht van genegeerde regels (datum, tijd, product, vertrek, bestemming en prijs), en je keuzes om locaties te negeren, worden lokaal in deze browser opgeslagen. Kaartnummers en kaarthoudernamen worden niet opgeslagen. Je kunt de gegevens altijd verwijderen. Voor bezoekstatistieken gebruikt deze site Umami Cloud zonder cookies. Umami ontvangt het paginaadres, de verwijzende pagina, browser, apparaattype, schermgrootte, taal en een globale locatie die uit je IP-adres wordt afgeleid (Umami bewaart het IP-adres niet in de statistieken). Er worden geen reisgegevens naar Umami verstuurd.',
    savingsLink: 'Bekijk de vergelijking ↓',
    closeBanner: 'Verberg dit bericht',
    year: 'Jaar',
    shareButton: 'Download afbeelding met overzicht',
    replaceFile: 'Laad een ander bestand',
    clearData: 'Verwijder mijn gegevens',
    summaryTitle: 'Je afbeelding met overzicht',
    summaryAlt: 'Overzicht van de geselecteerde periode, totale afstand en het aantal reizen',
    downloadImage: 'Download afbeelding',
    shareImage: 'Deel afbeelding',
    close: 'Sluiten',
    trips: 'Reizen',
    totalDistance: 'Totale afstand',
    averageDistance: 'Gemiddelde afstand',
    missingDistances: 'Ontbrekende afstanden',
    estimateWithOsm: 'Schat met OpenStreetMap',
    cancel: 'Annuleren',
    monthlyHeading: 'Kilometers per maand',
    monthlyNote: 'Gestapeld per vervoersmiddel. Reizen zonder bekende afstand zijn niet meegenomen.',
    monthlyAria: 'Kilometers per maand per vervoersmiddel',
    classHeading: '1e of 2e klas',
    classAria: 'Treinkilometers per maand per klas',
    hoursHeading: 'Favoriete reistijden',
    hoursNote: 'Reizen per incheckuur.',
    hoursAria: 'Reizen per incheckuur',
    rhythmHeading: 'Weekritme',
    rhythmNote: 'Check-ins per weekdag en uur. Donkerder betekent meer reizen.',
    insightsHeading: 'Inzichten',
    routesHeading: 'Meest gereisde routes',
    route: 'Route',
    type: 'Type',
    km: 'Km',
    savingsEyebrow: 'Besparingscheck',
    savingsTitle: 'Kun je besparen met een treinabonnement?',
    savingsGroups: 'Soort abonnement',
    businessOffers: 'Zakelijk (NS-Business Card)',
    personalOffers: 'Persoonlijk (NS Flex)',
    compareOptions: 'Vergelijk alle NS-opties',
    option: 'Optie',
    perMonth: 'Per maand',
    estimatedCost: 'Geschatte kosten',
    difference: 'Verschil',
    footerSources: 'Treinafstanden zijn NS-tariefafstanden op basis van open data over <a href="https://www.rijdendetreinen.nl/open-data/treinstations">stations</a> en <a href="https://www.rijdendetreinen.nl/open-data/tariefafstanden">tariefafstanden</a> van Rijden de Treinen. Optionele schattingen gebruiken <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap-bijdragers</a> via Nominatim.',
    disclaimer: 'Deze site is uitsluitend bedoeld ter informatie. Informatie, schattingen en berekeningen kunnen onvolledig of onjuist zijn. Gebruik deze site op eigen risico. Voor zover toegestaan door de toepasselijke wetgeving aanvaardt de eigenaar van de site geen aansprakelijkheid voor verlies of schade als gevolg van het gebruik van of vertrouwen op informatie op deze site.',

    allYears: 'Alle jaren',
    dataInfo: ({ count, fileName, imported }) => `${tripCount('nl', count)} geladen${fileName ? ` uit ${fileName}` : ''}${imported ? ` op ${imported}` : ''}`,
    travelDays: ({ count }) => `op ${formatNumber('nl', count)} ${count === 1 ? 'reisdag' : 'reisdagen'}`,
    straightLineNote: ({ distance }) => `incl. ${distance} km geschat in vogelvlucht`,
    noDistance: ({ count }) => `${tripCount('nl', count)} zonder afstand`,
    basedOnTrips: ({ measured, total }) => `op basis van ${formatNumber('nl', measured)} van ${formatNumber('nl', total)} reizen`,
    perTrip: 'per reis',
    fileError: ({ fileName, detail }) => `Kan "${fileName}" niet lezen: ${detail}`,
    fileUnexpected: ({ detail }) => `Er ging iets mis bij het verwerken van het bestand. Technische details: ${detail}`,
    noWorksheet: 'De werkmap heeft geen leesbaar eerste werkblad.',
    invalidHeaders: 'Dit bestand lijkt geen NS-reisoverzicht: de kolommen "Datum" en "Product" zijn niet gevonden.',
    noJourneys: 'Er zijn geen reizen gevonden in dit bestand.',
    unsavedFormula: 'Een formule heeft geen opgeslagen resultaat. Bereken de werkmap opnieuw, sla deze op en probeer het nog eens.',
    clearConfirmation: 'Je reisgegevens en opgeslagen plaatsopzoekingen uit deze browser verwijderen?',
    referenceError: 'De referentiegegevens van stations konden niet worden geladen. Open deze pagina via een webserver (niet als lokaal bestand) en probeer het opnieuw.',
    summaryCreateError: ({ detail }) => `Kan je afbeelding met overzicht niet maken: ${detail}`,
    summaryShareError: ({ detail }) => `Kan je afbeelding met overzicht niet delen: ${detail}`,
    summaryDisplayError: 'Kan je afbeelding met overzicht niet weergeven.',
    summaryCanvasError: 'Je browser kon de afbeelding met overzicht niet maken.',
    estimateDescription: ({ unknown, stops }) => `Geen bekende afstand voor ${tripCount('nl', unknown)}, voornamelijk met bus, tram en metro: NS-tariefafstanden gelden alleen voor treinstations. `
      + `Je kunt deze afstanden in vogelvlucht schatten door ${stopCount('nl', stops)} op te zoeken bij OpenStreetMap (Nominatim). `
      + 'Alleen de stopnamen worden verstuurd. Datums, tijden, prijzen en kaartgegevens blijven op je apparaat. '
      + `Vanwege de gebruiksvoorwaarden van OpenStreetMap wordt één naam per seconde opgezocht (ongeveer ${seconds('nl', stops)}).`,
    estimateLookup: ({ stops }) => `${stopCount('nl', stops)} opzoeken`,
    estimateUnknown: ({ unknown }) => `Afstand nog onbekend voor ${tripCount('nl', unknown)}: de stations of haltes konden niet worden gevonden.`,
    ignoredUnknownRows: ({ count }) => `${formatNumber('nl', count)} ${count === 1 ? 'regel is' : 'regels zijn'} genegeerd omdat vertrek of bestemming "Onbekend" bevat. ${count === 1 ? 'Deze regel telt' : 'Deze regels tellen'} niet mee in de berekeningen.`,
    ignoredSelectedRows: ({ count }) => `${formatNumber('nl', count)} ${count === 1 ? 'regel is' : 'regels zijn'} uitgesloten van dit overzicht omdat je een locatie hebt genegeerd.`,
    unknownDate: 'Datum onbekend',
    clarifyLocation: ({ name }) => `Verduidelijk locatie: ${name}`,
    missingLocation: 'Ontbrekende vertrek- of aankomstlocatie',
    locationAmbiguous: 'Er zijn meerdere haltes gevonden. Kies een resultaat of voeg informatie toe en zoek opnieuw.',
    locationNotFound: 'Er is geen passende OV-halte gevonden. Voeg een plaats, straat of haltenaam toe en zoek opnieuw.',
    locationNeedsStopLookup: 'Eerdere resultaten konden niet als halte worden bevestigd. Zoek opnieuw in OpenStreetMap.',
    locationMatches: 'Mogelijke locaties',
    locationChoose: 'Kies een locatie',
    locationDetails: 'Specifiekere locatie (wordt naar OpenStreetMap verstuurd)',
    locationSearch: 'Zoek opnieuw',
    ignoreLocation: 'Negeren',
    includeLocation: ({ name }) => `${name} weer meenemen`,
    estimateProgress: ({ done, total }) => `${formatNumber('nl', done)} van ${formatNumber('nl', total)} opgezocht…`,
    estimateRetry: ({ wait }) => `OpenStreetMap is druk, opnieuw proberen over ${seconds('nl', wait)}…`,
    estimateError: ({ detail }) => `Het schatten van afstanden is gestopt: ${detail}`,
    lookupNetwork: 'OpenStreetMap kon niet worden bereikt. Controleer je internetverbinding of probeer het later opnieuw: mogelijk beperkt OpenStreetMap het aantal verzoeken.',
    lookupRateLimit: 'OpenStreetMap beperkt momenteel het aantal verzoeken. De tot nu toe gevonden haltes zijn opgeslagen; probeer de rest over een paar minuten op te zoeken.',
    lookupHttp: ({ status }) => `Opzoeken via OpenStreetMap mislukt (HTTP ${status}).`,
    lookupResponse: 'OpenStreetMap stuurde een onverwacht antwoord.',
    chartError: 'De grafiekbibliotheek kon niet worden geladen.',
    tooltipTotal: ({ distance }) => `Totaal: ${distance} km`,
    hourAxis: 'Incheckuur',
    hoursUntimed: ({ count }) => `Reizen per incheckuur. Niet weergegeven: ${tripCount('nl', count)} zonder inchecktijd in de export (meestal bus, tram en metro).`,
    heatmapTitle: ({ weekday, hour, count }) => `${weekday} ${hour}:00 – ${tripCount('nl', count)}`,
    noTrips: 'Geen reizen in deze periode.',
    trainCount: ({ count }) => `${formatNumber('nl', count)} ${count === 1 ? 'treinreis' : 'treinreizen'}`,
    monthsCount: ({ count }) => `${formatNumber('nl', count)} ${count === 1 ? 'maand' : 'maanden'}`,
    firstClassLine: ({ count, spend, peak }) => `Van deze reizen waren er ${formatNumber('nl', count)} in de 1e klas (${spend}, waarvan ${formatNumber('nl', peak)} in de spits). Voor elke optie zijn hiervoor de prijzen van de 1e klas gebruikt.`,
    savingRoute: ({ a, b }) => ` voor ${a} ↔ ${b}`,
    savingBanner: ({ saving, name }) => `Je kunt ongeveer <strong>${saving} per jaar</strong> besparen met ${name}.`,
    savingBannerNone: 'We hebben de NS-abonnementen met je reizen vergeleken: vol tarief betalen is voor jou het voordeligst.',
    savingBannerNoneBusiness: 'We hebben de zakelijke NS-abonnementen met je reizen vergeleken: vol tarief betalen is voor jou het voordeligst.',
    savingAmount: 'Geschatte besparing',
    perYear: 'per jaar',
    suggestion: ({ link, route }) => `Suggestie: ${link}${route}`,
    savingPitch: ({ description, trips, period, baseline, total, fees, saving }) => `${description} Je ${trips} over ${period} kostten ${baseline} tegen vol tarief. Met dit abonnement hadden ze ongeveer ${total} gekost, inclusief ${fees} aan abonnementskosten: <strong>${saving} minder</strong>.`,
    peakNote: ({ share, firstClass }) => `${share}% van je treinreizen was in de spits, wanneer de meeste kortingen niet gelden. ${firstClass}`,
    noSuggestion: 'Geen abonnement aanbevolen',
    noSuggestionPitch: ({ trips, period }) => `Geen van de NS-opties zou je ${trips} over ${period} merkbaar goedkoper maken. Vol tarief betalen is het voordeligst voor dit reispatroon.`,
    peakOnly: ({ share, firstClass }) => `${share}% van je treinreizen was in de spits. ${firstClass}`,
    baselineOption: 'Geen abonnement (vol tarief)',
    best: 'Beste',
    fareUnits: ({ count }) => `${formatNumber('nl', count)} ${count === 1 ? 'tariefeenheid' : 'tariefeenheden'}`,
    validFrom: ({ date }) => ` geldig vanaf ${date}`,
    validUntil: ({ date }) => ` geldig tot ${date}`,
    savingsNote: ({ validFrom, source, business }) => `Schatting op basis van de treinprijzen in je export, ervan uitgaande dat dit het volle tarief is, en van NS-prijzen${validFrom} (${source}). Voor elke maand in de periode zijn abonnementskosten meegerekend. `
      + (business
        ? 'Bedragen zijn exclusief btw, zoals op een factuur van de NS-Business Card. Abonnementen zijn voor de 2e klas, tenzij 1e klas in de naam staat; voor andere reizen in de 1e klas zijn de NS-prijzen voor de 1e klas per abonnement gebruikt. Traject op Maat, NS-Business Collectief en Intercity direct Altijd Toeslagvrij zijn niet meegenomen. '
        : 'Bedragen zijn inclusief 9% btw. De abonnementen zijn voor de 2e klas; voor reizen in de 1e klas zijn de NS-prijzen voor de 1e klas per abonnement gebruikt. ')
      + 'Feestdagen, samenreiskorting en andere vervoerders zijn niet meegerekend. '
      + 'Betaalt je werkgever je reizen of krijg je een zakelijke kaart, overleg dan met je werkgever voordat je iets verandert.',
    secondClass: '2e klas',
    firstClass: '1e klas',
    classTrainDetail: ({ share, distance }) => `${share}% van de treinreizen · ${distance} km`,
    classFirstDetail: ({ share, distance, peak }) => `${share}% van de treinreizen · ${distance} km · ${peak}% in de spits`,
    classNoFirst: 'Geen reizen in de 1e klas in deze periode',
    classPaidExtra: 'Extra betaald voor 1e klas',
    classExtraDetail: ({ matched }) => `excl. btw, vergeleken met je eigen tarieven voor de 2e klas op dezelfde route en hetzelfde moment van de dag${matched}`,
    classMatched: ({ matched, total }) => ` (${formatNumber('nl', matched)} van ${formatNumber('nl', total)} reizen)`,
    trainKm: 'Treinkilometers',
    modeTrain: 'Trein',
    modeBus: 'Bus/tram/metro',
    busiestMonth: 'Drukste maand',
    kmTravelled: ({ distance }) => `${distance} km gereisd`,
    favouriteDay: 'Favoriete dag',
    tripsOf: ({ count, total }) => `${formatNumber('nl', count)} van ${formatNumber('nl', total)} reizen`,
    favouriteHour: 'Favoriet uur',
    checkins: ({ count }) => `${formatNumber('nl', count)} ${count === 1 ? 'check-in' : 'check-ins'}`,
    peakHourTravel: 'Reizen in de spits',
    peakHourDetail: 'van de reizen met inchecktijd begint op werkdagen tussen 06:30 en 09:00 of tussen 16:00 en 18:30',
    longestTrip: 'Langste reis',
    timeInTransit: 'Reistijd',
    hoursUnit: 'uur',
    transitDetail: ({ count, speed }) => `van incheck tot uitcheck voor ${tripCount('nl', count)}${speed}`,
    averageSpeed: ({ speed }) => ` · gem. ${speed} km/u`,
    travelDaysHeading: 'Reisdagen',
    tripsPerDay: ({ count }) => `${count} reizen per reisdag`,
    placesVisited: 'Bezochte plaatsen',
    distinctStops: 'verschillende stations en haltes',
    faresExVat: 'Reiskosten (excl. btw)',
    perKm: ({ amount }) => `≈ € ${amount} per km`,
    pricedTrips: ({ count }) => `${tripCount('nl', count)} met bekende prijs`,
    shareAllYears: ({ years }) => `Alle jaren (${years})`,
  },
};

export function translate(language, key, values = {}) {
  localeFor(language);
  if (!Object.hasOwn(MESSAGES[language], key)) throw new Error(`Missing ${language} translation: ${key}`);
  const message = MESSAGES[language][key];
  return typeof message === 'function' ? message(values) : message;
}

export function modeLabel(language, mode) {
  const keys = { Train: 'modeTrain', 'Bus/tram/metro': 'modeBus', '1st class': 'firstClass', '2nd class': 'secondClass' };
  return Object.hasOwn(keys, mode) ? translate(language, keys[mode]) : mode;
}

export function translatePage(language, doc = document) {
  const title = translate(language, 'title');
  doc.documentElement.lang = language;
  doc.title = title;
  for (const element of doc.querySelectorAll('[data-i18n]')) {
    element.textContent = translate(language, element.dataset.i18n);
  }
  for (const element of doc.querySelectorAll('[data-i18n-html]')) {
    element.innerHTML = translate(language, element.dataset.i18nHtml);
  }
  for (const element of doc.querySelectorAll('[data-i18n-aria-label]')) {
    element.setAttribute('aria-label', translate(language, element.dataset.i18nAriaLabel));
  }
  for (const element of doc.querySelectorAll('[data-i18n-alt]')) {
    element.setAttribute('alt', translate(language, element.dataset.i18nAlt));
  }
}
