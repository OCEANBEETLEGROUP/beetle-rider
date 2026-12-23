/**
 * 免許の国の表（d9・12/22 夜・段0 で IdpChecker.astro の中から出した。中身は前のまま＝決まりを書き換えない）。
 *   OK＝1949 ジュネーブ条約の国（国際免許で乗れる）／TR＝JAF の翻訳文＋自国の免許で乗れる国／BOTH＝どちらでも／NG＝日本で認められない国
 * 🔴 2026-12-24 直し: 警視庁の一覧（警察庁の資料・2026-12-21 更新）に全部の国を合わせた。翻訳文で乗れるのは ドイツ・フランス・スイス・ベルギー・モナコ・台湾 の6つだけ。
 *   https://www.keishicho.metro.tokyo.lg.jp/menkyo/menkyo/kokugai/kokugai04.html ／ https://www.npa.go.jp/policies/application/license_renewal/have_DL_issed_another_country.html
 * 使う所: IdpChecker.astro（前の形）・d9/LicenseCheck.astro（G6）。予約の画面の決まり（beetle-rider-booking の licenseCountries.ts・riderRules）と同じ考え方:
 *   CHOPPER＝jp_large・idp_a・jaf_a・usfj／E-MOPED＝jp_moped・jp_ordinary・jp_motorcycle・idp_a・idp_b・jaf_a・jaf_b・usfj／E-BIKE＝免許なし・16歳から
 */
export const OK: [string, string][] = [
  ['EE','Estonia'],['SI','Slovenia'],['LT','Lithuania'],['HR','Croatia'],['AE','United Arab Emirates'],
  ['US','United States'],['CA','Canada'],['GB','United Kingdom'],['IE','Ireland'],['AU','Australia'],['NZ','New Zealand'],
  ['KR','South Korea'],['TH','Thailand'],['SG','Singapore'],['MY','Malaysia'],['PH','Philippines'],['HK','Hong Kong'],['MO','Macau'],
  ['IN','India'],['LK','Sri Lanka'],['KH','Cambodia'],['LA','Laos'],['BD','Bangladesh'],
  ['IT','Italy'],['ES','Spain'],['PT','Portugal'],['NL','Netherlands'],['LU','Luxembourg'],
  ['AT','Austria'],['DK','Denmark'],['NO','Norway'],['SE','Sweden'],['FI','Finland'],['IS','Iceland'],
  ['PL','Poland'],['CZ','Czechia'],['SK','Slovakia'],['HU','Hungary'],['RO','Romania'],['GR','Greece'],['MT','Malta'],['CY','Cyprus'],
  ['TR','Türkiye'],['IL','Israel'],['ZA','South Africa'],['EG','Egypt'],
  ['AR','Argentina'],['CL','Chile'],['PE','Peru'],['EC','Ecuador'],['DO','Dominican Republic'],['TT','Trinidad & Tobago'],
  ['FJ','Fiji'],['PG','Papua New Guinea'],
  ['JO','Jordan'],['LB','Lebanon'],['GE','Georgia'],['SM','San Marino'],
  ['TN','Tunisia'],['SN','Senegal'],['NA','Namibia'],['MG','Madagascar'],
  ['PY','Paraguay'],
];
export const TR: [string, string][] = [['DE','Germany'],['FR','France'],['CH','Switzerland'],['BE','Belgium'],['TW','Taiwan'],['MC','Monaco']];
/** 「国際免許でも翻訳文でも」の国。今は無い（前はフランスとベルギーを入れていたが、この2か国の国際免許は日本では使えない） */
export const BOTH: [string, string][] = [];
export const NG: [string, string][] = [
  ['RU','Russia'],['BG','Bulgaria'],['AL','Albania'],['RS','Serbia'],['GH','Ghana'],['CI',"Côte d'Ivoire"],['ZW','Zimbabwe'],['BW','Botswana'],['CU','Cuba'],
  ['CN','China (Mainland)'],['VN','Vietnam'],['ID','Indonesia'],['BR','Brazil'],['MX','Mexico'],
  ['UA','Ukraine'],['KZ','Kazakhstan'],['UZ','Uzbekistan'],['AZ','Azerbaijan'],['AM','Armenia'],['KG','Kyrgyzstan'],['TM','Turkmenistan'],['BY','Belarus'],['MD','Moldova'],
  ['LV','Latvia'],['QA','Qatar'],
  ['MN','Mongolia'],['MM','Myanmar'],
];
/** 警察庁が調べている途中・一覧に無い国。答えは「確かめます」（DM） */
export const ASK: [string, string][] = [['MA','Morocco'],['PK','Pakistan'],['KE','Kenya'],['JM','Jamaica'],['DZ','Algeria'],['VE','Venezuela'],['BB','Barbados']];
