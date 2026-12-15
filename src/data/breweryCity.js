function cleanLocation(value) {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '';
}

function locationKey(value) {
  return cleanLocation(value).normalize('NFC').toLowerCase();
}

export function breweryCityLocation(brewery) {
  const country = cleanLocation(brewery?.country);
  const region = cleanLocation(brewery?.state_province);
  const city = cleanLocation(brewery?.city);
  return country && region && city ? { country, region, city } : null;
}

export function breweriesInCity(breweries, selectedBrewery, location) {
  const matches = breweries.filter((brewery) => {
    const candidate = breweryCityLocation(brewery);
    return candidate && brewery.brewery_type !== 'closed'
      && locationKey(candidate.country) === locationKey(location.country)
      && locationKey(candidate.region) === locationKey(location.region)
      && locationKey(candidate.city) === locationKey(location.city);
  });
  return matches.some((brewery) => brewery === selectedBrewery
    || (typeof selectedBrewery.id === 'string' && selectedBrewery.id.trim()
      && brewery.id === selectedBrewery.id))
    ? matches : [selectedBrewery, ...matches];
}
