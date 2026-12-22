# Tax and identity number registry (dec-2026)

Source of truth: `public/engine.js`. Masking is deterministic and runs only in the browser.

## Rules
1. A value that follows a known label is masked whatever its length or grouping (at least 4 digits).
2. Without a label, only distinctive shapes are masked, plus the Portuguese NIF and the Brazilian CPF/CNPJ.
3. Amounts, percentages, dates and years are left alone.
4. Acronyms that are also ordinary words (PIB, ICE, BIN, RUN, RG, UID, PAN, SIN and others) need a separator such as ":" or "n.º", or at least 7 digits (values with letters are always masked).

## Tested by country (synthetic values)
| Country | Labels tested |
|---|---|
| AD | NRT |
| AE | identity number (also without label) |
| AL | NUP, NUIS |
| AR | CUIT (also without label) |
| AT | UID (also without label) |
| AU | ABN, TFN |
| BA | JIB |
| BE | National identification number (also without label) |
| BG | EGN |
| BR | CPF (also without label), CNPJ (also without label), RG |
| BY | УНП |
| CA | SIN, BN |
| CH | AHV-Nr. (also without label), TVA (also without label) |
| CL | RUT (also without label) |
| CN | 身份证号码 (also without label) |
| CO | NIT (also without label), cédula de ciudadanía |
| CR | cédula jurídica |
| CZ | rodné číslo |
| DE | Steuer-IdNr |
| DK | CPR (also without label) |
| DO | RNC |
| EC | RUC |
| EE | isikukood |
| ES | DNI (also without label), NIE (also without label) |
| FI | henkilötunnus (also without label) |
| FR | numéro de sécurité sociale |
| GB | NINO (also without label), UTR, NHS number |
| GR | AFM |
| GT | NIT |
| HK | HKID (also without label) |
| HR | OIB |
| HU | adószám |
| ID | NIK |
| IE | PPS Number (also without label) |
| IL | identity number |
| IN | Aadhaar (also without label), PAN (also without label) |
| IR | national ID number |
| IS | Kennitala (also without label) |
| IT | codice fiscale (also without label) |
| JP | My Number |
| KR | 주민등록번호 (also without label) |
| KW | personal number |
| KZ | IIN |
| LK | NIC |
| LT | asmens kodas |
| LU | matricule (also without label) |
| LV | personas kods (also without label) |
| MD | IDNP |
| ME | JMBG |
| MK | ЕДБ |
| MX | CURP (also without label), RFC (also without label) |
| MY | NRIC No. (also without label) |
| NG | TIN |
| NL | BSN |
| NO | fødselsnummer, orgnr |
| NZ | IRD |
| PE | RUC |
| PH | TIN |
| PK | CNIC (also without label) |
| PL | PESEL |
| PT | NIF (also without label), cartão de cidadão, NISS |
| PY | RUC |
| RO | CNP |
| RS | PIB |
| RU | ИНН, СНИЛС |
| SA | TIN |
| SE | personnummer (also without label) |
| SG | NRIC (also without label) |
| SI | EMŠO |
| SM | C.O.E. |
| SV | NIT |
| TH | identification number (also without label) |
| TR | T.C. Kimlik No |
| TW | 統編, national ID number (also without label) |
| UA | РНОКПП |
| US | SSN (also without label), EIN (also without label) |
| UY | RUT |
| UZ | СТИР |
| VE | RIF (also without label) |
| VN | national ID number |
| ZA | ID number |
| ZW | ID number |

## Acronyms (case-sensitive)
NIF, NIPC, NIE, CIF, DNI, CUIT, CUIL, RUT, RUC, RFC, CURP, NIT, RTN, RIF, CPF, CNPJ, MEI, SSN, ITIN, ATIN, PTIN, EIN, FEIN, TIN, SIN, BN, UTR, NINO, CRN, PPSN?, CRO, SIREN, SIRET, RCS, KBO, BCE, BSN, RSIN, KVK, UID, UIDNr, IDE, AHV, AVS, HRB, HRA, NIP, REGON, PESEL, OIB, EIK, CUI, CNP, DIČ, IČO, IČ DPH, CVR, CPR, HETU, OCN, ИНН, УНП, БИН, ИИН, ЕГРПОУ, ІПН, VKN, TCKN, PAN, TAN, GSTIN, NTN, BIN, ABN, ACN, TFN, IRD, NZBN, UEN, NRIC, USCC, TRN, CR No, KRA PIN, NUIT, NUIS, NIPT, JMBG, EMBS, ПИБ, PIB, ICE, NUP, ssPIN, EGN, JMBG, EMBG, EDB, EMŠO, AMKA, AFM, HKID, NIK, NID, NPWP, IIN, PPSN, PPS, IDNP, CNIC, NIC, PSN, NHS, CHI, NHI, IRD, CURP, IMSS, RUN, RNC, JIB, GST, VSK, VASK, MWST, TVA-Nr, UNZR, RG, SSN/ITIN, ЕДБ, СТИР, ІНПП, БСН, ЖСН, ЄДРПОУ, РНОКПП, NRT, ИНН/КПП, ОГРН, СНИЛС

## Names (case-insensitive, regular expression)
```
n\.?\s?[º°o]\.?\s?(?:de\s)?(?:contribuinte|TVA|IVA)|contribuinte|número (?:fiscal|de identificação fiscal|de contribuinte)|identificação fiscal|inscrição (?:estadual|municipal)|tax(?:payer)? (?:identification )?(?:id|number|no\.?|ref(?:erence)?)|(?:VAT|GST) ?(?:id|number|no\.?|reg(?:istration)?(?: no\.?)?)|company (?:registration )?(?:number|no\.?)|num[ée]ro (?:fiscal|d[’']identification fiscale|de TVA|SIREN|SIRET)|TVA intracommunautaire|matricule(?: national)?|n[uú]mero de identificaci[óo]n (?:fiscal|tributaria)|registro (?:fiscal|federal de contribuyentes)|codice fiscale|partita IVA|P\.\s?IVA|C\.F\.|Steuer-?(?:ID|identifikationsnummer|nummer)|USt-?Id(?:-?Nr\.?|Nr\.?)?|Umsatzsteuer-?ID|Handelsregister(?:nummer)?|UID-Nummer|Steiernummer|TVA-Nummer|BTW(?:-nummer)?|organisationsnummer|personnummer|Y-tunnus|momsnummer|national (?:identification|identity|id) (?:number|no\.?|card)|personal (?:identification )?(?:number|code)|identity (?:card )?number|ID (?:number|no\.?|card)|social (?:security|insurance) number|national insurance(?: number| no\.?)?|corporate number|unified social credit (?:code|identifier)|insurance number|Aadhaar(?: card)?|Kennitala|kennitala|rodné číslo|rodne cislo|isikukood|henkilötunnus|asmens kodas|personas kods|fødselsnummer|organisasjonsnummer|orgnr\.?|org\.?\s?nr\.?|samordningsnummer|Mispar Zehut|T\.?C\.? Kimlik(?: No)?|Steuer-?IdNr\.?|AHV(?:-Nr\.?)?|N[o°º]\.? AVS|Sozialversicherungsnummer|Matricule(?: CNS)?|numéro de sécurité sociale|INSEE(?: code)?|carte d[’']identité|numéro d[’']identification(?: national)?|cartão de cidadão|bilhete de identidade|número de identificação(?: civil| da segurança social)?|NISS|carteira de identidade|c[ée]dula(?: (?:de (?:ciudadan[ií]a|identidad|identificaci[óo]n)|jur[ií]dica))?|documento de identidad|número de la seguridad social|carta d[’']identit[àa]|tessera sanitaria|身份证号码?|統一社會信用代碼|統編|주민등록번호|رقم الهوية|C\.O\.E\.|adószám|PVM kodas|PVN|ΑΦΜ|My Number|法人番号|マイナンバー|统一社会信用代码|纳税人识别号|사업자등록번호|الرقم الضريبي
```

## Unlabelled shapes
```js
var TAX_SHAPES = [
    /\b(?:ATU\d{8}|BE[01]\d{9}|BG\d{9,10}|CY\d{8}[A-Z]|CZ\d{8,10}|DE\d{9}|DK\d{8}|EE\d{9}|EL\d{9}|ES[A-Z0-9]\d{7}[A-Z0-9]|FI\d{8}|FR[A-Z0-9]{2} ?\d{9}|HR\d{11}|HU\d{8}|IE\d{7}[A-Z]{1,2}|IT\d{11}|LT(?:\d{9}|\d{12})|LU\d{8}|LV\d{11}|MT\d{8}|NL\d{9}B\d{2}|PL\d{10}|PT\d{9}|RO\d{6,10}|SE\d{12}|SI\d{8}|SK\d{10}|GB(?:\d{9}|\d{12})|CHE-?\d{3}\.?\d{3}\.?\d{3})(?![\w-])/g,
    /(?<![\w.-])\d{3}-\d{2}-\d{4}(?![\w-])/g,                                 /* US SSN / ITIN */
    /(?<![\w.-])\d{2}-\d{7}(?![\w-]|[.,]\d)/g,                                /* US EIN */
    /(?<![\w.-])(?:20|23|24|27|30|33|34)-\d{8}-\d(?![\w-])/g,                 /* AR CUIT / CUIL */
    /(?<![\w.-])\d{1,2}\.\d{3}\.\d{3}-[\dkK](?![\w-])/g,                      /* CL RUT */
    /(?<![\w-])(?:\d{8}-?[A-HJ-NP-TV-Z]|[XYZ]-?\d{7}-?[A-Z])(?![\w-])/g,      /* ES DNI / NIE */
    /(?<![\w-])[A-Z]{6}\d{2}[A-EHLMPRST]\d{2}[A-Z]\d{3}[A-Z](?![\w-])/g,      /* IT codice fiscale */
    /(?<![\w-])[A-Z&Ñ]{3,4}\d{6}[A-Z0-9]{3}(?![\w-])/g,                       /* MX RFC */
    /(?<![\w-])\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9](?![\w-])/g,           /* IN GSTIN */
    /(?<![\w-])[A-Z]{3}[ABCFGHJLPT][A-Z]\d{4}[A-Z](?![\w-])/g,                /* IN PAN */
    /(?<![\w.+-])(?!(?:19|20)\d\d (?:19|20)\d\d)[2-9]\d{3} \d{4} \d{4}(?![\w-]| \d)/g,                             /* IN Aadhaar */
    /(?<![\w.-])\d{6}-\d{7}(?![\w-])/g,                                        /* KR RRN */
    /(?<![\w.-])(?:\d\d(?:0[1-9]|1[0-2])\d\d|(?:0[1-9]|[12]\d|3[01])(?:0[1-9]|1[0-2])\d\d)[-+]\d{4}(?![\w-]|[.,]\d)/g,                              /* SE / DK personal number */
    /(?<![\w.-])\d{6}-\d{5}(?![\w-])/g,                                        /* LV personal code */
    /(?<![\w-])(?:0[1-9]|[12]\d|3[01])(?:0[1-9]|1[0-2])\d\d[-+A]\d{3}[0-9A-FHJ-NPR-Y](?![\w-])/g,                     /* FI henkilotunnus */
    /(?<![\w-])\d{17}[\dX](?![\w-])/g,                                         /* CN resident ID */
    /(?<![\w-])[A-CEGHJ-PR-TW-Z]{2} ?\d{2} ?\d{2} ?\d{2} ?[A-D](?![\w-])/g,   /* UK NINO */
    /(?<![\w-])784-?\d{4}-?\d{7}-?\d(?![\w-])/g,                               /* AE Emirates ID */
    /(?<![\w.-])\d-\d{4}-\d{5}-\d{2}-\d(?![\w-])/g,                            /* TH population code */
    /(?<![\w.-])756\.\d{4}\.\d{4}\.\d{2}(?![\w-])/g,                           /* CH AHV/AVS */
    /(?<![\w.-])\d{6}-\d{2}-\d{4}(?![\w-])/g,                                  /* MY NRIC */
    /(?<![\w.-])\d{5}-\d{7}-\d(?![\w-])/g,                                     /* PK CNIC */
    /(?<![\w-])[A-Z][12]\d{8}(?![\w-])/g,                                      /* TW national ID */
    /(?<![\w-])[STFGM]\d{7}[A-Z](?![\w-])/g,                                   /* SG NRIC / FIN */
    /(?<![\w-])[A-Z]{4}\d{6}[HMX][A-Z]{5}[A-Z0-9]\d(?![\w-])/g,                /* MX CURP */
    /(?<![\w-])[JGVEP]-\d{8}-\d(?![\w-])/g,                                    /* VE RIF */
    /(?<![\w.-])\d{2}\.\d{2}\.\d{2}-\d{3}\.\d{2}(?![\w-])/g,                   /* BE national register */
    /(?<![\w-])[A-Z]{1,2}\d{6}\([0-9A]\)/g,                                    /* HK ID */
    /(?<![\w-])\d{7}[A-W][A-IW]?(?![\w-])/g,                                   /* IE PPS */
    /(?<![\w.-])\d{3}\.\d{3}\.\d{3}-\d(?![\w-])/g,                             /* CO NIT */
    /(?<![\w-])(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{5}(?![\w-])/g  /* LU matricule */
  ];
```

## Sources
- https://en.wikipedia.org/wiki/VAT_identification_number (stored copy of 2026-11-30)
- https://en.wikipedia.org/wiki/National_identification_number (stored copy of 2026-11-30)
- OECD portal, not read page by page: https://www.oecd.org/tax/automatic-exchange/crs-implementation-and-assistance/tax-identification-numbers/

## Limits
No list is complete and countries not listed above were not tested. A bare number with no label and no
distinctive shape is not recognised; use the long-number option.
