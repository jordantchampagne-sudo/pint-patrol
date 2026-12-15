export const greetingLanguages = {
  en: { label: 'English', text: 'I got one for both of us! Cheers!' },
  es: { label: 'Spanish', text: '¡Tengo uno para cada uno de nosotros! ¡Salud!' },
  de: { label: 'German', text: 'Ich habe eins für jeden von uns! Prost!' },
  nl: { label: 'Dutch', text: 'Ik heb er een voor ieder van ons! Proost!' },
  fr: { label: 'French', text: 'J\'en ai un pour chacun de nous ! Santé !' },
  fi: { label: 'Finnish', text: 'Minulla on yksi meille kummallekin! Kippis!' },
  sv: { label: 'Swedish', text: 'Jag har en åt oss var! Skål!' },
  ga: { label: 'Irish', text: 'Tá ceann agam do gach duine againn! Sláinte!' },
  gd: { label: 'Scottish Gaelic', text: 'Tha glainne agam airson gach duine againn! Slàinte!' },
  it: { label: 'Italian', text: 'Ne ho uno per ciascuno di noi! Salute!' },
  ja: { label: 'Japanese', text: 'ふたり分持ってきたよ！乾杯！', romanization: 'Futari-bun motte kita yo! Kanpai!' },
  pl: { label: 'Polish', text: 'Mam po jednym dla każdego z nas! Na zdrowie!' },
  pt: { label: 'Portuguese', text: 'Tenho um para cada um de nós! Saúde!' },
  zh: { label: 'Mandarin Chinese', text: '我们一人一杯！干杯！', romanization: 'Wǒmen yì rén yì bēi! Gānbēi!' },
  af: { label: 'Afrikaans', text: 'Ek het een vir elkeen van ons! Gesondheid!' },
  ko: { label: 'Korean', text: '우리 둘을 위해 한 잔씩 가져왔어요! 건배!', romanization: 'Uri dureul wihae han janssik gajyeowasseoyo! Geonbae!' },
  uk: { label: 'Ukrainian', text: 'У мене є по келиху для кожного з нас! Будьмо!' },
};

export const countryGreetingLanguages = {
  Australia: ['en'],
  Austria: ['de', 'en'],
  Bahamas: ['en'],
  Belgium: ['nl', 'fr', 'de', 'en'],
  Bermuda: ['en'],
  Canada: ['en', 'fr'],
  England: ['en'],
  Finland: ['fi', 'sv', 'en'],
  France: ['fr', 'en'],
  Germany: ['de', 'en'],
  Ireland: ['ga', 'en'],
  'Isle of Man': ['en'],
  Italy: ['it', 'en'],
  Japan: ['ja', 'en'],
  Netherlands: ['nl', 'en'],
  'New Zealand': ['en'],
  Poland: ['pl', 'en'],
  Portugal: ['pt', 'en'],
  Scotland: ['gd', 'en'],
  Singapore: ['en', 'zh'],
  'South Africa': ['en', 'af'],
  'South Korea': ['ko', 'en'],
  Sweden: ['sv', 'en'],
  Ukraine: ['uk', 'en'],
  'United States': ['en', 'es'],
};

export function greetingForCountry(country, index = 0) {
  const codes = Object.hasOwn(countryGreetingLanguages, country)
    ? countryGreetingLanguages[country]
    : undefined;
  if (!codes || !Number.isInteger(index) || index < 0 || index >= codes.length) {
    throw new RangeError(`Unsupported greeting selection: ${country}, ${index}`);
  }
  const code = codes[index];
  return { country, index, code, ...greetingLanguages[code] };
}

export function nextCountryGreeting(country, current) {
  const first = greetingForCountry(country);
  return current?.country === country
    ? greetingForCountry(country, (current.index + 1) % countryGreetingLanguages[country].length)
    : first;
}
