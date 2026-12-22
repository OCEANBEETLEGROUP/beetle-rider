/**
 * 免許の国の表（d9・12/22 夜・段0 で IdpChecker.astro の中から出した。中身は前のまま＝決まりを書き換えない）。
 *   OK＝1949 ジュネーブ条約の国（国際免許で乗れる）／TR＝JAF の翻訳文＋自国の免許で乗れる国／BOTH＝どちらでも／NG＝日本で認められない国
 * 使う所: IdpChecker.astro（前の形）・d9/LicenseCheck.astro（G6）。予約の画面の決まり（beetle-rider-booking の licenseCountries.ts・riderRules）と同じ考え方:
 *   CHOPPER＝jp_large・idp_a・jaf_a・usfj／E-MOPED＝jp_moped・jp_ordinary・jp_motorcycle・idp_a・idp_b・jaf_a・jaf_b・usfj／E-BIKE＝免許なし・16歳から
 */
export const OK: [string, string][] = [
  ['US','United States'],['CA','Canada'],['GB','United Kingdom'],['IE','Ireland'],['AU','Australia'],['NZ','New Zealand'],
  ['KR','South Korea'],['TH','Thailand'],['SG','Singapore'],['MY','Malaysia'],['PH','Philippines'],['HK','Hong Kong'],['MO','Macau'],
  ['IN','India'],['LK','Sri Lanka'],['KH','Cambodia'],['LA','Laos'],['BD','Bangladesh'],['PK','Pakistan'],
  ['IT','Italy'],['ES','Spain'],['PT','Portugal'],['NL','Netherlands'],['LU','Luxembourg'],
  ['AT','Austria'],['DK','Denmark'],['NO','Norway'],['SE','Sweden'],['FI','Finland'],['IS','Iceland'],
  ['PL','Poland'],['CZ','Czechia'],['SK','Slovakia'],['HU','Hungary'],['RO','Romania'],['BG','Bulgaria'],['GR','Greece'],['MT','Malta'],['CY','Cyprus'],
  ['RU','Russia'],['TR','Türkiye'],['IL','Israel'],['ZA','South Africa'],['EG','Egypt'],['MA','Morocco'],
  ['AR','Argentina'],['CL','Chile'],['PE','Peru'],['EC','Ecuador'],['DO','Dominican Republic'],['JM','Jamaica'],['TT','Trinidad & Tobago'],
  ['FJ','Fiji'],['PG','Papua New Guinea'],
  ['JO','Jordan'],['LB','Lebanon'],['GE','Georgia'],['AL','Albania'],['SM','San Marino'],
  ['TN','Tunisia'],['DZ','Algeria'],['SN','Senegal'],['CI',"Côte d'Ivoire"],['GH','Ghana'],['KE','Kenya'],['ZW','Zimbabwe'],['BW','Botswana'],['NA','Namibia'],['MG','Madagascar'],
  ['VE','Venezuela'],['PY','Paraguay'],['CU','Cuba'],['BB','Barbados'],
];
export const TR: [string, string][] = [['DE','Germany'],['CH','Switzerland'],['TW','Taiwan'],['MC','Monaco'],['EE','Estonia'],['SI','Slovenia']];
export const BOTH: [string, string][] = [['FR','France'],['BE','Belgium']];
export const NG: [string, string][] = [
  ['CN','China (Mainland)'],['VN','Vietnam'],['ID','Indonesia'],['BR','Brazil'],['MX','Mexico'],
  ['UA','Ukraine'],['KZ','Kazakhstan'],['UZ','Uzbekistan'],['AZ','Azerbaijan'],['AM','Armenia'],['KG','Kyrgyzstan'],['TM','Turkmenistan'],['BY','Belarus'],['MD','Moldova'],
  ['LT','Lithuania'],['LV','Latvia'],['HR','Croatia'],['QA','Qatar'],
  ['MN','Mongolia'],['MM','Myanmar'],
];

