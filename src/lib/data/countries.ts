// =============================================================================
// FreeProjectz — Country Data with ISD Codes
// =============================================================================
// Complete list of countries with ISO codes, ISD codes, and flag emojis.
// Used by Country and ISD Code searchable dropdowns.
// =============================================================================

export interface Country {
  name: string;
  code: string;
  isdCode: string;
  flag: string;
}

export const COUNTRIES: Country[] = [
  { name: "Afghanistan", code: "AF", isdCode: "+93", flag: "🇦🇫" },
  { name: "Albania", code: "AL", isdCode: "+355", flag: "🇦🇱" },
  { name: "Algeria", code: "DZ", isdCode: "+213", flag: "🇩🇿" },
  { name: "Argentina", code: "AR", isdCode: "+54", flag: "🇦🇷" },
  { name: "Australia", code: "AU", isdCode: "+61", flag: "🇦🇺" },
  { name: "Austria", code: "AT", isdCode: "+43", flag: "🇦🇹" },
  { name: "Bahrain", code: "BH", isdCode: "+973", flag: "🇧🇭" },
  { name: "Bangladesh", code: "BD", isdCode: "+880", flag: "🇧🇩" },
  { name: "Belgium", code: "BE", isdCode: "+32", flag: "🇧🇪" },
  { name: "Bhutan", code: "BT", isdCode: "+975", flag: "🇧🇹" },
  { name: "Brazil", code: "BR", isdCode: "+55", flag: "🇧🇷" },
  { name: "Brunei", code: "BN", isdCode: "+673", flag: "🇧🇳" },
  { name: "Bulgaria", code: "BG", isdCode: "+359", flag: "🇧🇬" },
  { name: "Cambodia", code: "KH", isdCode: "+855", flag: "🇰🇭" },
  { name: "Canada", code: "CA", isdCode: "+1", flag: "🇨🇦" },
  { name: "Chile", code: "CL", isdCode: "+56", flag: "🇨🇱" },
  { name: "China", code: "CN", isdCode: "+86", flag: "🇨🇳" },
  { name: "Colombia", code: "CO", isdCode: "+57", flag: "🇨🇴" },
  { name: "Croatia", code: "HR", isdCode: "+385", flag: "🇭🇷" },
  { name: "Czech Republic", code: "CZ", isdCode: "+420", flag: "🇨🇿" },
  { name: "Denmark", code: "DK", isdCode: "+45", flag: "🇩🇰" },
  { name: "Egypt", code: "EG", isdCode: "+20", flag: "🇪🇬" },
  { name: "Estonia", code: "EE", isdCode: "+372", flag: "🇪🇪" },
  { name: "Ethiopia", code: "ET", isdCode: "+251", flag: "🇪🇹" },
  { name: "Finland", code: "FI", isdCode: "+358", flag: "🇫🇮" },
  { name: "France", code: "FR", isdCode: "+33", flag: "🇫🇷" },
  { name: "Germany", code: "DE", isdCode: "+49", flag: "🇩🇪" },
  { name: "Ghana", code: "GH", isdCode: "+233", flag: "🇬🇭" },
  { name: "Greece", code: "GR", isdCode: "+30", flag: "🇬🇷" },
  { name: "Hong Kong", code: "HK", isdCode: "+852", flag: "🇭🇰" },
  { name: "Hungary", code: "HU", isdCode: "+36", flag: "🇭🇺" },
  { name: "Iceland", code: "IS", isdCode: "+354", flag: "🇮🇸" },
  { name: "India", code: "IN", isdCode: "+91", flag: "🇮🇳" },
  { name: "Indonesia", code: "ID", isdCode: "+62", flag: "🇮🇩" },
  { name: "Iran", code: "IR", isdCode: "+98", flag: "🇮🇷" },
  { name: "Iraq", code: "IQ", isdCode: "+964", flag: "🇮🇶" },
  { name: "Ireland", code: "IE", isdCode: "+353", flag: "🇮🇪" },
  { name: "Israel", code: "IL", isdCode: "+972", flag: "🇮🇱" },
  { name: "Italy", code: "IT", isdCode: "+39", flag: "🇮🇹" },
  { name: "Japan", code: "JP", isdCode: "+81", flag: "🇯🇵" },
  { name: "Jordan", code: "JO", isdCode: "+962", flag: "🇯🇴" },
  { name: "Kazakhstan", code: "KZ", isdCode: "+7", flag: "🇰🇿" },
  { name: "Kenya", code: "KE", isdCode: "+254", flag: "🇰🇪" },
  { name: "Kuwait", code: "KW", isdCode: "+965", flag: "🇰🇼" },
  { name: "Latvia", code: "LV", isdCode: "+371", flag: "🇱🇻" },
  { name: "Lebanon", code: "LB", isdCode: "+961", flag: "🇱🇧" },
  { name: "Lithuania", code: "LT", isdCode: "+370", flag: "🇱🇹" },
  { name: "Luxembourg", code: "LU", isdCode: "+352", flag: "🇱🇺" },
  { name: "Malaysia", code: "MY", isdCode: "+60", flag: "🇲🇾" },
  { name: "Maldives", code: "MV", isdCode: "+960", flag: "🇲🇻" },
  { name: "Mexico", code: "MX", isdCode: "+52", flag: "🇲🇽" },
  { name: "Mongolia", code: "MN", isdCode: "+976", flag: "🇲🇳" },
  { name: "Morocco", code: "MA", isdCode: "+212", flag: "🇲🇦" },
  { name: "Myanmar", code: "MM", isdCode: "+95", flag: "🇲🇲" },
  { name: "Nepal", code: "NP", isdCode: "+977", flag: "🇳🇵" },
  { name: "Netherlands", code: "NL", isdCode: "+31", flag: "🇳🇱" },
  { name: "New Zealand", code: "NZ", isdCode: "+64", flag: "🇳🇿" },
  { name: "Nigeria", code: "NG", isdCode: "+234", flag: "🇳🇬" },
  { name: "Norway", code: "NO", isdCode: "+47", flag: "🇳🇴" },
  { name: "Oman", code: "OM", isdCode: "+968", flag: "🇴🇲" },
  { name: "Pakistan", code: "PK", isdCode: "+92", flag: "🇵🇰" },
  { name: "Palestine", code: "PS", isdCode: "+970", flag: "🇵🇸" },
  { name: "Peru", code: "PE", isdCode: "+51", flag: "🇵🇪" },
  { name: "Philippines", code: "PH", isdCode: "+63", flag: "🇵🇭" },
  { name: "Poland", code: "PL", isdCode: "+48", flag: "🇵🇱" },
  { name: "Portugal", code: "PT", isdCode: "+351", flag: "🇵🇹" },
  { name: "Qatar", code: "QA", isdCode: "+974", flag: "🇶🇦" },
  { name: "Romania", code: "RO", isdCode: "+40", flag: "🇷🇴" },
  { name: "Russia", code: "RU", isdCode: "+7", flag: "🇷🇺" },
  { name: "Saudi Arabia", code: "SA", isdCode: "+966", flag: "🇸🇦" },
  { name: "Singapore", code: "SG", isdCode: "+65", flag: "🇸🇬" },
  { name: "Slovakia", code: "SK", isdCode: "+421", flag: "🇸🇰" },
  { name: "Slovenia", code: "SI", isdCode: "+386", flag: "🇸🇮" },
  { name: "South Africa", code: "ZA", isdCode: "+27", flag: "🇿🇦" },
  { name: "South Korea", code: "KR", isdCode: "+82", flag: "🇰🇷" },
  { name: "Spain", code: "ES", isdCode: "+34", flag: "🇪🇸" },
  { name: "Sri Lanka", code: "LK", isdCode: "+94", flag: "🇱🇰" },
  { name: "Sweden", code: "SE", isdCode: "+46", flag: "🇸🇪" },
  { name: "Switzerland", code: "CH", isdCode: "+41", flag: "🇨🇭" },
  { name: "Taiwan", code: "TW", isdCode: "+886", flag: "🇹🇼" },
  { name: "Thailand", code: "TH", isdCode: "+66", flag: "🇹🇭" },
  { name: "Turkey", code: "TR", isdCode: "+90", flag: "🇹🇷" },
  { name: "Ukraine", code: "UA", isdCode: "+380", flag: "🇺🇦" },
  { name: "United Arab Emirates", code: "AE", isdCode: "+971", flag: "🇦🇪" },
  { name: "United Kingdom", code: "GB", isdCode: "+44", flag: "🇬🇧" },
  { name: "United States", code: "US", isdCode: "+1", flag: "🇺🇸" },
  { name: "Uruguay", code: "UY", isdCode: "+598", flag: "🇺🇾" },
  { name: "Uzbekistan", code: "UZ", isdCode: "+998", flag: "🇺🇿" },
  { name: "Venezuela", code: "VE", isdCode: "+58", flag: "🇻🇪" },
  { name: "Vietnam", code: "VN", isdCode: "+84", flag: "🇻🇳" },
  { name: "Yemen", code: "YE", isdCode: "+967", flag: "🇾🇪" },
  { name: "Zimbabwe", code: "ZW", isdCode: "+263", flag: "🇿🇼" },
];

/**
 * Get ISD code for a given country name.
 * Used for auto-mapping when user selects a country.
 */
export function getIsdCodeByCountry(countryName: string): string {
  const country = COUNTRIES.find(
    (c) => c.name.toLowerCase() === countryName.toLowerCase()
  );
  return country?.isdCode || "";
}

/**
 * Format ISD code options for the dropdown.
 * Returns label like "🇮🇳 India (+91)"
 */
export function formatIsdOption(country: Country): string {
  return `${country.flag} ${country.name} (${country.isdCode})`;
}
