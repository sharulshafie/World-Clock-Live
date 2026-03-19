export interface CityEntry {
  city: string;
  country: string;
  timezone: string;
}

export const CITIES: CityEntry[] = [
  // UTC
  { city: "Universal Time", country: "UTC", timezone: "UTC" },

  // Americas — United States
  { city: "New York", country: "United States", timezone: "America/New_York" },
  { city: "Boston", country: "United States", timezone: "America/New_York" },
  { city: "Miami", country: "United States", timezone: "America/New_York" },
  { city: "Atlanta", country: "United States", timezone: "America/New_York" },
  { city: "Washington DC", country: "United States", timezone: "America/New_York" },
  { city: "Chicago", country: "United States", timezone: "America/Chicago" },
  { city: "Houston", country: "United States", timezone: "America/Chicago" },
  { city: "Dallas", country: "United States", timezone: "America/Chicago" },
  { city: "Minneapolis", country: "United States", timezone: "America/Chicago" },
  { city: "Denver", country: "United States", timezone: "America/Denver" },
  { city: "Salt Lake City", country: "United States", timezone: "America/Denver" },
  { city: "Albuquerque", country: "United States", timezone: "America/Denver" },
  { city: "Phoenix", country: "United States", timezone: "America/Phoenix" },
  { city: "Tucson", country: "United States", timezone: "America/Phoenix" },
  { city: "Los Angeles", country: "United States", timezone: "America/Los_Angeles" },
  { city: "San Francisco", country: "United States", timezone: "America/Los_Angeles" },
  { city: "Seattle", country: "United States", timezone: "America/Los_Angeles" },
  { city: "Las Vegas", country: "United States", timezone: "America/Los_Angeles" },
  { city: "Portland", country: "United States", timezone: "America/Los_Angeles" },
  { city: "Honolulu", country: "United States", timezone: "Pacific/Honolulu" },
  { city: "Anchorage", country: "United States", timezone: "America/Anchorage" },

  // Americas — Canada
  { city: "Toronto", country: "Canada", timezone: "America/Toronto" },
  { city: "Montreal", country: "Canada", timezone: "America/Toronto" },
  { city: "Ottawa", country: "Canada", timezone: "America/Toronto" },
  { city: "Vancouver", country: "Canada", timezone: "America/Vancouver" },
  { city: "Victoria", country: "Canada", timezone: "America/Vancouver" },
  { city: "Calgary", country: "Canada", timezone: "America/Edmonton" },
  { city: "Edmonton", country: "Canada", timezone: "America/Edmonton" },
  { city: "Winnipeg", country: "Canada", timezone: "America/Winnipeg" },
  { city: "Halifax", country: "Canada", timezone: "America/Halifax" },
  { city: "Quebec City", country: "Canada", timezone: "America/Toronto" },

  // Americas — Latin America
  { city: "Mexico City", country: "Mexico", timezone: "America/Mexico_City" },
  { city: "Guadalajara", country: "Mexico", timezone: "America/Mexico_City" },
  { city: "Monterrey", country: "Mexico", timezone: "America/Mexico_City" },
  { city: "Cancún", country: "Mexico", timezone: "America/Cancun" },
  { city: "Tijuana", country: "Mexico", timezone: "America/Tijuana" },
  { city: "Bogotá", country: "Colombia", timezone: "America/Bogota" },
  { city: "Medellín", country: "Colombia", timezone: "America/Bogota" },
  { city: "Cali", country: "Colombia", timezone: "America/Bogota" },
  { city: "Lima", country: "Peru", timezone: "America/Lima" },
  { city: "São Paulo", country: "Brazil", timezone: "America/Sao_Paulo" },
  { city: "Rio de Janeiro", country: "Brazil", timezone: "America/Sao_Paulo" },
  { city: "Brasília", country: "Brazil", timezone: "America/Sao_Paulo" },
  { city: "Manaus", country: "Brazil", timezone: "America/Manaus" },
  { city: "Fortaleza", country: "Brazil", timezone: "America/Fortaleza" },
  { city: "Buenos Aires", country: "Argentina", timezone: "America/Argentina/Buenos_Aires" },
  { city: "Córdoba", country: "Argentina", timezone: "America/Argentina/Cordoba" },
  { city: "Santiago", country: "Chile", timezone: "America/Santiago" },
  { city: "Caracas", country: "Venezuela", timezone: "America/Caracas" },
  { city: "Quito", country: "Ecuador", timezone: "America/Guayaquil" },
  { city: "Guayaquil", country: "Ecuador", timezone: "America/Guayaquil" },
  { city: "La Paz", country: "Bolivia", timezone: "America/La_Paz" },
  { city: "Asunción", country: "Paraguay", timezone: "America/Asuncion" },
  { city: "Montevideo", country: "Uruguay", timezone: "America/Montevideo" },
  { city: "Havana", country: "Cuba", timezone: "America/Havana" },
  { city: "Panama City", country: "Panama", timezone: "America/Panama" },
  { city: "San José", country: "Costa Rica", timezone: "America/Costa_Rica" },
  { city: "Guatemala City", country: "Guatemala", timezone: "America/Guatemala" },
  { city: "Santo Domingo", country: "Dominican Republic", timezone: "America/Santo_Domingo" },
  { city: "Port-au-Prince", country: "Haiti", timezone: "America/Port-au-Prince" },
  { city: "Kingston", country: "Jamaica", timezone: "America/Jamaica" },
  { city: "Port of Spain", country: "Trinidad & Tobago", timezone: "America/Port_of_Spain" },

  // Europe
  { city: "London", country: "United Kingdom", timezone: "Europe/London" },
  { city: "Edinburgh", country: "United Kingdom", timezone: "Europe/London" },
  { city: "Manchester", country: "United Kingdom", timezone: "Europe/London" },
  { city: "Birmingham", country: "United Kingdom", timezone: "Europe/London" },
  { city: "Dublin", country: "Ireland", timezone: "Europe/Dublin" },
  { city: "Reykjavik", country: "Iceland", timezone: "Atlantic/Reykjavik" },
  { city: "Lisbon", country: "Portugal", timezone: "Europe/Lisbon" },
  { city: "Porto", country: "Portugal", timezone: "Europe/Lisbon" },
  { city: "Madrid", country: "Spain", timezone: "Europe/Madrid" },
  { city: "Barcelona", country: "Spain", timezone: "Europe/Madrid" },
  { city: "Seville", country: "Spain", timezone: "Europe/Madrid" },
  { city: "Paris", country: "France", timezone: "Europe/Paris" },
  { city: "Lyon", country: "France", timezone: "Europe/Paris" },
  { city: "Marseille", country: "France", timezone: "Europe/Paris" },
  { city: "Berlin", country: "Germany", timezone: "Europe/Berlin" },
  { city: "Munich", country: "Germany", timezone: "Europe/Berlin" },
  { city: "Hamburg", country: "Germany", timezone: "Europe/Berlin" },
  { city: "Frankfurt", country: "Germany", timezone: "Europe/Berlin" },
  { city: "Cologne", country: "Germany", timezone: "Europe/Berlin" },
  { city: "Amsterdam", country: "Netherlands", timezone: "Europe/Amsterdam" },
  { city: "Rotterdam", country: "Netherlands", timezone: "Europe/Amsterdam" },
  { city: "Brussels", country: "Belgium", timezone: "Europe/Brussels" },
  { city: "Zurich", country: "Switzerland", timezone: "Europe/Zurich" },
  { city: "Geneva", country: "Switzerland", timezone: "Europe/Zurich" },
  { city: "Bern", country: "Switzerland", timezone: "Europe/Zurich" },
  { city: "Vienna", country: "Austria", timezone: "Europe/Vienna" },
  { city: "Rome", country: "Italy", timezone: "Europe/Rome" },
  { city: "Milan", country: "Italy", timezone: "Europe/Rome" },
  { city: "Naples", country: "Italy", timezone: "Europe/Rome" },
  { city: "Turin", country: "Italy", timezone: "Europe/Rome" },
  { city: "Stockholm", country: "Sweden", timezone: "Europe/Stockholm" },
  { city: "Gothenburg", country: "Sweden", timezone: "Europe/Stockholm" },
  { city: "Oslo", country: "Norway", timezone: "Europe/Oslo" },
  { city: "Copenhagen", country: "Denmark", timezone: "Europe/Copenhagen" },
  { city: "Helsinki", country: "Finland", timezone: "Europe/Helsinki" },
  { city: "Tallinn", country: "Estonia", timezone: "Europe/Tallinn" },
  { city: "Riga", country: "Latvia", timezone: "Europe/Riga" },
  { city: "Vilnius", country: "Lithuania", timezone: "Europe/Vilnius" },
  { city: "Warsaw", country: "Poland", timezone: "Europe/Warsaw" },
  { city: "Kraków", country: "Poland", timezone: "Europe/Warsaw" },
  { city: "Prague", country: "Czech Republic", timezone: "Europe/Prague" },
  { city: "Bratislava", country: "Slovakia", timezone: "Europe/Bratislava" },
  { city: "Budapest", country: "Hungary", timezone: "Europe/Budapest" },
  { city: "Vienna", country: "Austria", timezone: "Europe/Vienna" },
  { city: "Ljubljana", country: "Slovenia", timezone: "Europe/Ljubljana" },
  { city: "Zagreb", country: "Croatia", timezone: "Europe/Zagreb" },
  { city: "Sarajevo", country: "Bosnia & Herzegovina", timezone: "Europe/Sarajevo" },
  { city: "Belgrade", country: "Serbia", timezone: "Europe/Belgrade" },
  { city: "Skopje", country: "North Macedonia", timezone: "Europe/Skopje" },
  { city: "Tirana", country: "Albania", timezone: "Europe/Tirane" },
  { city: "Athens", country: "Greece", timezone: "Europe/Athens" },
  { city: "Thessaloniki", country: "Greece", timezone: "Europe/Athens" },
  { city: "Sofia", country: "Bulgaria", timezone: "Europe/Sofia" },
  { city: "Bucharest", country: "Romania", timezone: "Europe/Bucharest" },
  { city: "Chișinău", country: "Moldova", timezone: "Europe/Chisinau" },
  { city: "Kyiv", country: "Ukraine", timezone: "Europe/Kyiv" },
  { city: "Kharkiv", country: "Ukraine", timezone: "Europe/Kyiv" },
  { city: "Odessa", country: "Ukraine", timezone: "Europe/Kyiv" },
  { city: "Minsk", country: "Belarus", timezone: "Europe/Minsk" },
  { city: "Moscow", country: "Russia", timezone: "Europe/Moscow" },
  { city: "St. Petersburg", country: "Russia", timezone: "Europe/Moscow" },
  { city: "Nicosia", country: "Cyprus", timezone: "Asia/Nicosia" },
  { city: "Istanbul", country: "Turkey", timezone: "Europe/Istanbul" },
  { city: "Ankara", country: "Turkey", timezone: "Europe/Istanbul" },
  { city: "Yekaterinburg", country: "Russia", timezone: "Asia/Yekaterinburg" },
  { city: "Novosibirsk", country: "Russia", timezone: "Asia/Novosibirsk" },
  { city: "Vladivostok", country: "Russia", timezone: "Asia/Vladivostok" },

  // Africa
  { city: "Cairo", country: "Egypt", timezone: "Africa/Cairo" },
  { city: "Alexandria", country: "Egypt", timezone: "Africa/Cairo" },
  { city: "Lagos", country: "Nigeria", timezone: "Africa/Lagos" },
  { city: "Abuja", country: "Nigeria", timezone: "Africa/Lagos" },
  { city: "Johannesburg", country: "South Africa", timezone: "Africa/Johannesburg" },
  { city: "Cape Town", country: "South Africa", timezone: "Africa/Johannesburg" },
  { city: "Durban", country: "South Africa", timezone: "Africa/Johannesburg" },
  { city: "Nairobi", country: "Kenya", timezone: "Africa/Nairobi" },
  { city: "Casablanca", country: "Morocco", timezone: "Africa/Casablanca" },
  { city: "Marrakech", country: "Morocco", timezone: "Africa/Casablanca" },
  { city: "Algiers", country: "Algeria", timezone: "Africa/Algiers" },
  { city: "Tunis", country: "Tunisia", timezone: "Africa/Tunis" },
  { city: "Tripoli", country: "Libya", timezone: "Africa/Tripoli" },
  { city: "Khartoum", country: "Sudan", timezone: "Africa/Khartoum" },
  { city: "Addis Ababa", country: "Ethiopia", timezone: "Africa/Addis_Ababa" },
  { city: "Dar es Salaam", country: "Tanzania", timezone: "Africa/Dar_es_Salaam" },
  { city: "Kampala", country: "Uganda", timezone: "Africa/Kampala" },
  { city: "Kinshasa", country: "DR Congo", timezone: "Africa/Kinshasa" },
  { city: "Accra", country: "Ghana", timezone: "Africa/Accra" },
  { city: "Dakar", country: "Senegal", timezone: "Africa/Dakar" },
  { city: "Luanda", country: "Angola", timezone: "Africa/Luanda" },
  { city: "Maputo", country: "Mozambique", timezone: "Africa/Maputo" },
  { city: "Harare", country: "Zimbabwe", timezone: "Africa/Harare" },
  { city: "Lusaka", country: "Zambia", timezone: "Africa/Lusaka" },

  // Middle East
  { city: "Dubai", country: "UAE", timezone: "Asia/Dubai" },
  { city: "Abu Dhabi", country: "UAE", timezone: "Asia/Dubai" },
  { city: "Riyadh", country: "Saudi Arabia", timezone: "Asia/Riyadh" },
  { city: "Jeddah", country: "Saudi Arabia", timezone: "Asia/Riyadh" },
  { city: "Mecca", country: "Saudi Arabia", timezone: "Asia/Riyadh" },
  { city: "Doha", country: "Qatar", timezone: "Asia/Qatar" },
  { city: "Kuwait City", country: "Kuwait", timezone: "Asia/Kuwait" },
  { city: "Manama", country: "Bahrain", timezone: "Asia/Bahrain" },
  { city: "Muscat", country: "Oman", timezone: "Asia/Muscat" },
  { city: "Tel Aviv", country: "Israel", timezone: "Asia/Jerusalem" },
  { city: "Jerusalem", country: "Israel", timezone: "Asia/Jerusalem" },
  { city: "Beirut", country: "Lebanon", timezone: "Asia/Beirut" },
  { city: "Damascus", country: "Syria", timezone: "Asia/Damascus" },
  { city: "Amman", country: "Jordan", timezone: "Asia/Amman" },
  { city: "Baghdad", country: "Iraq", timezone: "Asia/Baghdad" },
  { city: "Tehran", country: "Iran", timezone: "Asia/Tehran" },
  { city: "Erbil", country: "Iraq", timezone: "Asia/Baghdad" },

  // South Asia
  { city: "Karachi", country: "Pakistan", timezone: "Asia/Karachi" },
  { city: "Lahore", country: "Pakistan", timezone: "Asia/Karachi" },
  { city: "Islamabad", country: "Pakistan", timezone: "Asia/Karachi" },
  { city: "Mumbai", country: "India", timezone: "Asia/Kolkata" },
  { city: "Delhi", country: "India", timezone: "Asia/Kolkata" },
  { city: "Kolkata", country: "India", timezone: "Asia/Kolkata" },
  { city: "Bangalore", country: "India", timezone: "Asia/Kolkata" },
  { city: "Chennai", country: "India", timezone: "Asia/Kolkata" },
  { city: "Hyderabad", country: "India", timezone: "Asia/Kolkata" },
  { city: "Ahmedabad", country: "India", timezone: "Asia/Kolkata" },
  { city: "Pune", country: "India", timezone: "Asia/Kolkata" },
  { city: "Dhaka", country: "Bangladesh", timezone: "Asia/Dhaka" },
  { city: "Chittagong", country: "Bangladesh", timezone: "Asia/Dhaka" },
  { city: "Colombo", country: "Sri Lanka", timezone: "Asia/Colombo" },
  { city: "Kathmandu", country: "Nepal", timezone: "Asia/Kathmandu" },
  { city: "Kabul", country: "Afghanistan", timezone: "Asia/Kabul" },
  { city: "Tashkent", country: "Uzbekistan", timezone: "Asia/Tashkent" },
  { city: "Almaty", country: "Kazakhstan", timezone: "Asia/Almaty" },

  // Southeast Asia
  { city: "Bangkok", country: "Thailand", timezone: "Asia/Bangkok" },
  { city: "Chiang Mai", country: "Thailand", timezone: "Asia/Bangkok" },
  { city: "Jakarta", country: "Indonesia", timezone: "Asia/Jakarta" },
  { city: "Surabaya", country: "Indonesia", timezone: "Asia/Jakarta" },
  { city: "Medan", country: "Indonesia", timezone: "Asia/Jakarta" },
  { city: "Bali", country: "Indonesia", timezone: "Asia/Makassar" },
  { city: "Makassar", country: "Indonesia", timezone: "Asia/Makassar" },
  { city: "Jayapura", country: "Indonesia", timezone: "Asia/Jayapura" },
  { city: "Phnom Penh", country: "Cambodia", timezone: "Asia/Phnom_Penh" },
  { city: "Vientiane", country: "Laos", timezone: "Asia/Vientiane" },
  { city: "Yangon", country: "Myanmar", timezone: "Asia/Yangon" },
  { city: "Hanoi", country: "Vietnam", timezone: "Asia/Ho_Chi_Minh" },
  { city: "Ho Chi Minh City", country: "Vietnam", timezone: "Asia/Ho_Chi_Minh" },
  { city: "Da Nang", country: "Vietnam", timezone: "Asia/Ho_Chi_Minh" },
  { city: "Singapore", country: "Singapore", timezone: "Asia/Singapore" },
  { city: "Kuala Lumpur", country: "Malaysia", timezone: "Asia/Kuala_Lumpur" },
  { city: "Penang", country: "Malaysia", timezone: "Asia/Kuala_Lumpur" },
  { city: "Manila", country: "Philippines", timezone: "Asia/Manila" },
  { city: "Cebu", country: "Philippines", timezone: "Asia/Manila" },
  { city: "Bandar Seri Begawan", country: "Brunei", timezone: "Asia/Brunei" },
  { city: "Dili", country: "Timor-Leste", timezone: "Asia/Dili" },

  // East Asia
  { city: "Hong Kong", country: "Hong Kong", timezone: "Asia/Hong_Kong" },
  { city: "Macau", country: "Macau", timezone: "Asia/Macau" },
  { city: "Taipei", country: "Taiwan", timezone: "Asia/Taipei" },
  { city: "Shanghai", country: "China", timezone: "Asia/Shanghai" },
  { city: "Beijing", country: "China", timezone: "Asia/Shanghai" },
  { city: "Guangzhou", country: "China", timezone: "Asia/Shanghai" },
  { city: "Shenzhen", country: "China", timezone: "Asia/Shanghai" },
  { city: "Chengdu", country: "China", timezone: "Asia/Shanghai" },
  { city: "Chongqing", country: "China", timezone: "Asia/Shanghai" },
  { city: "Wuhan", country: "China", timezone: "Asia/Shanghai" },
  { city: "Xi'an", country: "China", timezone: "Asia/Shanghai" },
  { city: "Urumqi", country: "China", timezone: "Asia/Urumqi" },
  { city: "Tokyo", country: "Japan", timezone: "Asia/Tokyo" },
  { city: "Osaka", country: "Japan", timezone: "Asia/Tokyo" },
  { city: "Kyoto", country: "Japan", timezone: "Asia/Tokyo" },
  { city: "Yokohama", country: "Japan", timezone: "Asia/Tokyo" },
  { city: "Sapporo", country: "Japan", timezone: "Asia/Tokyo" },
  { city: "Nagoya", country: "Japan", timezone: "Asia/Tokyo" },
  { city: "Seoul", country: "South Korea", timezone: "Asia/Seoul" },
  { city: "Busan", country: "South Korea", timezone: "Asia/Seoul" },
  { city: "Incheon", country: "South Korea", timezone: "Asia/Seoul" },
  { city: "Pyongyang", country: "North Korea", timezone: "Asia/Pyongyang" },
  { city: "Ulaanbaatar", country: "Mongolia", timezone: "Asia/Ulaanbaatar" },

  // Oceania
  { city: "Sydney", country: "Australia", timezone: "Australia/Sydney" },
  { city: "Canberra", country: "Australia", timezone: "Australia/Sydney" },
  { city: "Melbourne", country: "Australia", timezone: "Australia/Melbourne" },
  { city: "Brisbane", country: "Australia", timezone: "Australia/Brisbane" },
  { city: "Gold Coast", country: "Australia", timezone: "Australia/Brisbane" },
  { city: "Perth", country: "Australia", timezone: "Australia/Perth" },
  { city: "Adelaide", country: "Australia", timezone: "Australia/Adelaide" },
  { city: "Darwin", country: "Australia", timezone: "Australia/Darwin" },
  { city: "Hobart", country: "Australia", timezone: "Australia/Hobart" },
  { city: "Auckland", country: "New Zealand", timezone: "Pacific/Auckland" },
  { city: "Wellington", country: "New Zealand", timezone: "Pacific/Auckland" },
  { city: "Christchurch", country: "New Zealand", timezone: "Pacific/Auckland" },
  { city: "Suva", country: "Fiji", timezone: "Pacific/Fiji" },
  { city: "Port Moresby", country: "Papua New Guinea", timezone: "Pacific/Port_Moresby" },
  { city: "Noumea", country: "New Caledonia", timezone: "Pacific/Noumea" },
  { city: "Papeete", country: "French Polynesia", timezone: "Pacific/Tahiti" },
  { city: "Apia", country: "Samoa", timezone: "Pacific/Apia" },
  { city: "Nuku'alofa", country: "Tonga", timezone: "Pacific/Tongatapu" },

  // Atlantic
  { city: "Azores", country: "Portugal", timezone: "Atlantic/Azores" },
  { city: "Cape Verde", country: "Cape Verde", timezone: "Atlantic/Cape_Verde" },
];

/** Look up city info by IANA timezone identifier. Returns first match. */
export function getCityByTimezone(timezone: string): CityEntry | undefined {
  return CITIES.find((c) => c.timezone === timezone);
}

/** Search cities by query (city name or country), return top N results. */
export function searchCities(query: string, limit = 8): CityEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: Array<{ entry: CityEntry; score: number }> = [];

  for (const entry of CITIES) {
    const cityLower = entry.city.toLowerCase();
    const countryLower = entry.country.toLowerCase();
    const tzLower = entry.timezone.toLowerCase();

    let score = 0;
    if (cityLower === q) score = 100;
    else if (cityLower.startsWith(q)) score = 80;
    else if (cityLower.includes(q)) score = 60;
    else if (countryLower.startsWith(q)) score = 40;
    else if (countryLower.includes(q)) score = 20;
    else if (tzLower.includes(q)) score = 10;

    if (score > 0) results.push({ entry, score });
  }

  results.sort((a, b) => b.score - a.score || a.entry.city.localeCompare(b.entry.city));
  return results.slice(0, limit).map((r) => r.entry);
}
