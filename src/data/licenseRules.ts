/**
 * 免許の国の表（全部の国と地域・244）。TAKE 2026-12-24「ちゃんと乗れる免許をどのくにでも説明して」＝「DM で確かめる」の答えは作らない。
 *   OK＝1949年ジュネーブ条約の国際免許で乗れる／TR＝自国の免許＋日本語の翻訳文（この6つだけ・国際免許は無効）
 *   FORM＝国際免許の表紙が 1949 年の形のときだけ乗れる（2種類を出す国〔警視庁の注記4〕・条約の国だが警察庁への回答が無い国・条約が適用される地域）
 *   NG＝日本で認められない国（条約に入っていない・1949 年の形を出していない）／TERR＝本国と同じ扱いの地域（グアム＝アメリカ など）
 * 元（2026-12-24 に読んだ）:
 *   警視庁の一覧（警察庁の資料・2026-12-21 更新） https://www.keishicho.metro.tokyo.lg.jp/menkyo/menkyo/kokugai/kokugai04.html
 *   警察庁 https://www.npa.go.jp/policies/application/license_renewal/have_DL_issed_another_country.html
 *   1949年ジュネーブ条約の締約国と適用地域（国連） https://treaties.un.org/pages/ViewDetailsV.aspx?src=TREATY&mtdsg_no=XI-B-1&chapter=11
 * 🔴 予約の表（beetle-rider-booking の src/domain/licenseCountries.ts）と同じ。書き出し元 ~/brdesign_work/1224lic/gen.py
 *   CHOPPER＝国際免許の A か大型二輪にあたる区分／E-MOPED＝国際免許の A か B・原付か普通免許／E-BIKE＝免許なし・16歳から
 */
export const OK: [string, string][] = [
  ['US',"United States"],['CA',"Canada"],['GB',"United Kingdom"],['IE',"Ireland"],['AU',"Australia"],['NZ',"New Zealand"],['KR',"South Korea"],['TH',"Thailand"],
  ['SG',"Singapore"],['MY',"Malaysia"],['PH',"Philippines"],['HK',"Hong Kong"],['MO',"Macau"],['IN',"India"],['LK',"Sri Lanka"],['KH',"Cambodia"],['LA',"Laos"],
  ['BN',"Brunei"],['IT',"Italy"],['ES',"Spain"],['PT',"Portugal"],['NL',"Netherlands"],['LU',"Luxembourg"],['AT',"Austria"],['DK',"Denmark"],['NO',"Norway"],
  ['SE',"Sweden"],['FI',"Finland"],['IS',"Iceland"],['EE',"Estonia"],['LT',"Lithuania"],['SI',"Slovenia"],['HR',"Croatia"],['PL',"Poland"],['CZ',"Czechia"],
  ['SK',"Slovakia"],['HU',"Hungary"],['RO',"Romania"],['GR',"Greece"],['MT',"Malta"],['CY',"Cyprus"],['VA',"Vatican City"],['TR',"Türkiye"],['IL',"Israel"],
  ['ZA',"South Africa"],['EG',"Egypt"],['BH',"Bahrain"],['JO',"Jordan"],['LB',"Lebanon"],['SY',"Syria"],['AR',"Argentina"],['CL',"Chile"],['PE',"Peru"],['EC',"Ecuador"],
  ['DO',"Dominican Republic"],['GT',"Guatemala"],['TT',"Trinidad and Tobago"],['FJ',"Fiji"],['PG',"Papua New Guinea"],['GE',"Georgia"],['SM',"San Marino"],
  ['TN',"Tunisia"],['SN',"Senegal"],['NA',"Namibia"],['MG',"Madagascar"],['MW',"Malawi"],['ML',"Mali"],['SL',"Sierra Leone"],['TG',"Togo"],['BJ',"Benin"],
  ['BF',"Burkina Faso"],['PY',"Paraguay"],['GG',"Guernsey"],['JE',"Jersey"],['IM',"Isle of Man"],['GI',"Gibraltar"],
];
export const TR: [string, string][] = [
  ['DE',"Germany"],['FR',"France"],['CH',"Switzerland"],['BE',"Belgium"],['MC',"Monaco"],['TW',"Taiwan"],
];
export const FORM: [string, string][] = [
  ['AE',"UAE"],['BD',"Bangladesh"],['MA',"Morocco"],['DZ',"Algeria"],['JM',"Jamaica"],['BB',"Barbados"],['VE',"Venezuela"],['NG',"Nigeria"],['NE',"Niger"],
  ['CD',"Congo (Kinshasa)"],['CG',"Congo (Brazzaville)"],['CF',"Central African Republic"],['HT',"Haiti"],['LS',"Lesotho"],['KG',"Kyrgyzstan"],['AW',"Aruba"],
  ['CW',"Curaçao"],['SX',"Sint Maarten"],['BQ',"Caribbean Netherlands"],['NC',"New Caledonia"],['PF',"French Polynesia"],['WF',"Wallis & Futuna"],['GL',"Greenland"],
  ['FO',"Faroe Islands"],['CK',"Cook Islands"],['NU',"Niue"],['TK',"Tokelau"],
];
export const NG: [string, string][] = [
  ['CN',"China"],['VN',"Vietnam"],['ID',"Indonesia"],['BR',"Brazil"],['MX',"Mexico"],['UA',"Ukraine"],['KZ',"Kazakhstan"],['UZ',"Uzbekistan"],['AZ',"Azerbaijan"],
  ['AM',"Armenia"],['TM',"Turkmenistan"],['BY',"Belarus"],['MD',"Moldova"],['LV',"Latvia"],['QA',"Qatar"],['MN',"Mongolia"],['MM',"Myanmar"],['RU',"Russia"],
  ['BG',"Bulgaria"],['AL',"Albania"],['RS',"Serbia"],['ME',"Montenegro"],['LI',"Liechtenstein"],['RW',"Rwanda"],['GH',"Ghana"],['CI',"Côte d'Ivoire"],['UG',"Uganda"],
  ['ZW',"Zimbabwe"],['BW',"Botswana"],['CU',"Cuba"],['AD',"Andorra"],['AF',"Afghanistan"],['AG',"Antigua & Barbuda"],['AI',"Anguilla"],['AO',"Angola"],
  ['BA',"Bosnia & Herzegovina"],['BI',"Burundi"],['BM',"Bermuda"],['BO',"Bolivia"],['BS',"Bahamas"],['BT',"Bhutan"],['BZ',"Belize"],['CM',"Cameroon"],['CO',"Colombia"],
  ['CR',"Costa Rica"],['CV',"Cape Verde"],['DJ',"Djibouti"],['DM',"Dominica"],['EH',"Western Sahara"],['ER',"Eritrea"],['ET',"Ethiopia"],['FK',"Falkland Islands"],
  ['FM',"Micronesia"],['GA',"Gabon"],['GD',"Grenada"],['GM',"Gambia"],['GN',"Guinea"],['GQ',"Equatorial Guinea"],['GW',"Guinea-Bissau"],['GY',"Guyana"],['HN',"Honduras"],
  ['IO',"British Indian Ocean Territory"],['IQ',"Iraq"],['IR',"Iran"],['KE',"Kenya"],['KI',"Kiribati"],['KM',"Comoros"],['KN',"St. Kitts & Nevis"],['KP',"North Korea"],
  ['KW',"Kuwait"],['KY',"Cayman Islands"],['LC',"St. Lucia"],['LR',"Liberia"],['LY',"Libya"],['MH',"Marshall Islands"],['MK',"North Macedonia"],['MR',"Mauritania"],
  ['MS',"Montserrat"],['MU',"Mauritius"],['MV',"Maldives"],['MZ',"Mozambique"],['NI',"Nicaragua"],['NP',"Nepal"],['NR',"Nauru"],['OM',"Oman"],['PA',"Panama"],
  ['PK',"Pakistan"],['PN',"Pitcairn Islands"],['PS',"Palestine"],['PW',"Palau"],['SA',"Saudi Arabia"],['SB',"Solomon Islands"],['SC',"Seychelles"],['SD',"Sudan"],
  ['SH',"St. Helena"],['SO',"Somalia"],['SR',"Suriname"],['SS',"South Sudan"],['ST',"São Tomé & Príncipe"],['SV',"El Salvador"],['SZ',"Eswatini"],
  ['TC',"Turks & Caicos Islands"],['TD',"Chad"],['TJ',"Tajikistan"],['TL',"Timor-Leste"],['TO',"Tonga"],['TV',"Tuvalu"],['TZ',"Tanzania"],['UY',"Uruguay"],
  ['VC',"St. Vincent & Grenadines"],['VG',"British Virgin Islands"],['VU',"Vanuatu"],['WS',"Samoa"],['XK',"Kosovo"],['YE',"Yemen"],['ZM',"Zambia"],
];
export const TERR: Record<string, string> = {'GU': 'US', 'PR': 'US', 'VI': 'US', 'AS': 'US', 'MP': 'US', 'GP': 'FR', 'MQ': 'FR', 'GF': 'FR', 'RE': 'FR', 'YT': 'FR', 'PM': 'FR', 'BL': 'FR', 'MF': 'FR', 'AX': 'FI', 'SJ': 'NO', 'CC': 'AU', 'CX': 'AU', 'NF': 'AU'};
