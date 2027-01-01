/* GCC Desk free calculators: core data and pure functions.
   Rates checked 30 to 31 December 2026. Reference date: 1 January 2027.
   For informational estimation only; does not constitute tax, legal, or compliance advice. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.GCCCalc = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var REFERENCE_DATE = '1 January 2027';
  var CHECKED_DATES = '30 to 31 December 2026';
  var DISCLAIMER = 'For informational estimation only; does not constitute tax, legal, or compliance advice.';

  var ORDER = ['KSA', 'UAE', 'QAT', 'OMN', 'BHR', 'KWT'];

  var COUNTRIES = {
    KSA: {
      code: 'KSA',
      name: 'Saudi Arabia',
      short: 'Saudi Arabia',
      currency: 'SAR',
      authority: 'ZATCA',
      authorityName: 'Zakat, Tax and Customs Authority (ZATCA)',
      authorityUrl: 'https://zatca.gov.sa',
      metaTax: 'VAT 15% · CIT 20%',
      metaCustoms: 'Duty 5% · Import VAT 15%',
      vat: {
        rate: 15,
        notes: [
          'Standard VAT rate is 15%. It rose from 5% on 1 July 2020.',
          'Registration is mandatory above SAR 375,000 of annual taxable supplies; voluntary above SAR 187,500.',
          'E-invoicing Wave 25 integration deadline is 1 February 2027 for VAT-registered businesses with VAT revenue above SAR 187,500 in 2022 to 2025.',
          'This tool applies the standard rate only. Zero-rated, exempt and out-of-scope supplies follow the VAT law.'
        ]
      },
      cit: {
        headline: '20%',
        shareRelevant: true,
        shareLabel: 'Non-Saudi ownership share',
        shareHelp: 'CIT applies to the non-Saudi share of profit. The Saudi and GCC share pays zakat.',
        optionLabel: '',
        notes: [
          '20% on the non-Saudi share of a resident company, a permanent establishment and a non-Saudi resident natural person.',
          'Zakat on the Saudi and GCC share: 2.5% of the zakat base per Hijri year (2.5778% for a Gregorian year).',
          'Oil and hydrocarbons 50% to 85% by capital invested; natural gas 20%.',
          'RHQ 0% on qualifying income for 30 years; SEZ 5% on qualifying income for up to 20 years.',
          'DMTT at 15% starts for fiscal years beginning on or after 1 January 2027 for MNE groups with global revenue of EUR 750m or more.',
          'Return and payment are due within 120 days of year end (30 April 2027 for FY ending 31 December 2026).'
        ]
      },
      customs: {
        defaultRate: 5,
        rateNote: 'The GCC common rate of 5% covers 8,592 of the 13,947 Saudi tariff lines (61.6%). Other bands: 0% (1,523 lines), 15% (1,296), 12% (569), 10% (485) and 6.5% (487). Confirm the 12-digit tariff line for your goods.',
        presets: [
          { rate: 5, label: '5% standard' },
          { rate: 0, label: '0% exempt line' },
          { rate: 15, label: '15%' },
          { rate: 12, label: '12%' },
          { rate: 10, label: '10%' },
          { rate: 6.5, label: '6.5%' },
          { rate: 25, label: '25% milk, eggs, flour' },
          { rate: 40, label: '40% fresh dates' },
          { rate: 100, label: '100% tobacco' }
        ],
        clearance: [
          'Declaration through FASAH at least 48 hours before arrival; before arrival at seaports since 29 October 2025.',
          'Conformity: SABER PCoC (SAR 500 plus VAT, 1 year) and SCoC (SAR 350 plus VAT, 90 days, every shipment).',
          'Commercial invoice and certificate of origin pre-certified by the origin chamber and the Saudi embassy; Arabic translation for commercial documents.',
          'Importer: commercial registration, customs broker authorisation and registration on FASAH. Records: 5 years.'
        ]
      }
    },

    UAE: {
      code: 'UAE',
      name: 'United Arab Emirates',
      short: 'UAE',
      currency: 'AED',
      authority: 'MoF / FTA',
      authorityName: 'Ministry of Finance and Federal Tax Authority',
      authorityUrl: 'https://tax.gov.ae',
      metaTax: 'VAT 5% · CIT 9%',
      metaCustoms: 'Duty 5% · Import VAT 5%',
      vat: {
        rate: 5,
        notes: [
          'Standard VAT rate is 5%, in force since 1 January 2018.',
          'Registration is mandatory above AED 375,000 of taxable supplies and imports (past 12 months or next 30 days); voluntary above AED 187,500.',
          'E-invoicing: mandatory from 1 January 2027 for businesses with revenue at or above AED 50,000,000. Smaller businesses appoint a service provider by 31 March 2027 and implement by 1 July 2027.',
          'This tool applies the standard rate only. Zero-rated, exempt and out-of-scope supplies follow the VAT law.'
        ]
      },
      cit: {
        headline: '9%',
        shareRelevant: false,
        shareLabel: '',
        shareHelp: '',
        optionLabel: 'Small Business Relief applies (revenue AED 3,000,000 or less)',
        notes: [
          '9% on taxable income above AED 375,000; 0% on the first AED 375,000.',
          'Qualifying Free Zone Person: 0% on qualifying income, with conditions on qualifying activities, substance and audited accounts.',
          'Small Business Relief: 0% where revenue is AED 3,000,000 or less, by election. Extended to periods ending on or before 31 December 2029.',
          'No withholding tax on dividends, interest, royalties or services.',
          'DMTT at 15% for MNE groups with global revenue of EUR 750m or more, for fiscal years starting on or after 1 January 2025.',
          'Return and payment are due within 9 months after the tax period end (30 September 2027 for FY ending 31 December 2026).'
        ]
      },
      customs: {
        defaultRate: 5,
        rateNote: 'The GCC common rate of 5% applies on CIF. Dubai Customs conversion bands are 0%, 5%, 10%, 50% and 100%. Confirm the 12-digit tariff line for your goods.',
        presets: [
          { rate: 5, label: '5% standard' },
          { rate: 0, label: '0% exempt line' },
          { rate: 10, label: '10% band' },
          { rate: 50, label: '50% band' },
          { rate: 100, label: '100% tobacco' }
        ],
        clearance: [
          'Declaration through Mirsal 2 (Dubai) or the emirate system. Documents to the customs office within 14 days; AED 50 per day of delay, up to 90 days.',
          'Conformity: MoIAT ECAS certificate or EQM licence; G-Mark for toys and low voltage equipment; Montaji for consumer products in Dubai.',
          'Trade licence and Dubai Customs business code via Dubai Trade (AED 100 new, AED 25 renewal).',
          'Importer records kept 5 years. Import VAT is 5% on CIF plus duty plus excise.'
        ]
      }
    },

    QAT: {
      code: 'QAT',
      name: 'Qatar',
      short: 'Qatar',
      currency: 'QAR',
      authority: 'GTA',
      authorityName: 'General Tax Authority (GTA)',
      authorityUrl: 'https://gta.gov.qa',
      metaTax: 'VAT 0% · CIT 10%',
      metaCustoms: 'Duty 5% · No VAT',
      vat: {
        rate: 0,
        notes: [
          'Qatar has not introduced VAT. The VAT rate is 0%.',
          'No VAT registration or VAT return applies today.',
          'The Cabinet approved a draft e-invoicing law on 6 May 2026; it is not enacted and no start date is published.'
        ]
      },
      cit: {
        headline: '10%',
        shareRelevant: true,
        shareLabel: 'Non-GCC ownership share',
        shareHelp: 'Entities wholly owned by Qatari and GCC nationals are not taxed. The 10% rate applies to the foreign-owned share of Qatar-source taxable income.',
        optionLabel: '',
        notes: [
          '10% flat on Qatar-source taxable income of foreign-owned entities and permanent establishments. Entities wholly owned by Qatari and GCC nationals are not taxed.',
          'Petroleum and petrochemicals at least 35%. QFC 10% flat; Qatar Free Zones offer a 20-year holiday for qualifying entities.',
          '5% withholding tax on payments to non-residents for services performed in Qatar, interest and royalties (dividends 0%).',
          'DMTT and IIR at 15% from fiscal years starting on or after 1 January 2025 for MNE groups with global revenue of EUR 750m or more.',
          'Return and payment are due within 4 months of year end (30 April 2027 for FY ending 31 December 2026).'
        ]
      },
      customs: {
        defaultRate: 5,
        rateNote: 'The GCC common rate of 5% applies on CIF. Higher rates: 100% on tobacco, alcohol and pork; 20% on iron bars, rods and cement; 30% on urea; 15% on records and musical instruments. Confirm the 12-digit tariff line for your goods.',
        presets: [
          { rate: 5, label: '5% standard' },
          { rate: 0, label: '0% exempt line' },
          { rate: 15, label: '15% records' },
          { rate: 20, label: '20% steel' },
          { rate: 30, label: '30% urea' },
          { rate: 100, label: '100% tobacco, alcohol, pork' }
        ],
        clearance: [
          'Declaration through Al Nadeeb or a licensed clearing agent; records kept 5 years.',
          'Invoice and certificate of origin attested by the chamber and MOFA. MOFA fee: QAR 150 for the COO and QAR 500 to 5,000 for commercial invoices.',
          'Import licence is limited to Qatari nationals or the Qatari partner in a limited liability partnership; HS code and origin must appear on the invoice, COO and goods.',
          'Conformity certificate from the country of origin for some goods; GSO standards; Arabic or Arabic-English labelling.'
        ]
      }
    },

    OMN: {
      code: 'OMN',
      name: 'Oman',
      short: 'Oman',
      currency: 'OMR',
      authority: 'OTA',
      authorityName: 'Oman Tax Authority (OTA)',
      authorityUrl: 'https://tms.taxoman.gov.om',
      metaTax: 'VAT 5% · CIT 15%',
      metaCustoms: 'Duty 5% · Import VAT 5%',
      vat: {
        rate: 5,
        notes: [
          'Standard VAT rate is 5%, in force since 16 April 2021.',
          'Registration is mandatory above OMR 38,500 of annual supplies; voluntary above OMR 19,250.',
          'E-invoicing (Fawtara): from 1 April 2027 for annual supplies above OMR 5,000,000; from 1 October 2027 for all other VAT-registered taxpayers.',
          'This tool applies the standard rate only. Zero-rated, exempt and out-of-scope supplies follow the VAT law.'
        ]
      },
      cit: {
        headline: '15%',
        shareRelevant: false,
        shareLabel: '',
        shareHelp: '',
        optionLabel: 'Small enterprise regime applies (3%)',
        notes: [
          '15% on net taxable income.',
          'Small enterprises 3%: OTA FAQ cites registered capital up to OMR 60,000, gross income up to OMR 150,000 and up to 25 workers; the consolidated law text says OMR 50,000, OMR 100,000 and 15 workers.',
          'Petroleum 55%.',
          '10% withholding tax on royalties, R&D, software, management fees and services paid to non-residents; dividends and interest are suspended.',
          'Personal income tax at 5% on individual income above OMR 42,000 takes effect on 1 January 2028.',
          'Return is due within 4 months of year end (3 months for small enterprises).'
        ]
      },
      customs: {
        defaultRate: 5,
        rateNote: 'The GCC common rate of 5% applies on CIF. GCC exempt lines and protective rates apply; tobacco 100%. Confirm the 12-digit tariff line for your goods.',
        presets: [
          { rate: 5, label: '5% standard' },
          { rate: 0, label: '0% exempt line' },
          { rate: 100, label: '100% tobacco' }
        ],
        clearance: [
          'Declaration and permits through Bayan before arrival; pre-arrival declaration is supported.',
          'Conformity: DGSM manufacturer declaration of conformity with a test report; GSO standards.',
          'Importer registered with MoCIIP and a member of the Oman Chamber of Commerce and Industry; an authorised representative may be appointed.',
          'Records kept 5 years. Import VAT is 5% on CIF plus duty plus excise.'
        ]
      }
    },

    BHR: {
      code: 'BHR',
      name: 'Bahrain',
      short: 'Bahrain',
      currency: 'BHD',
      authority: 'NBR',
      authorityName: 'National Bureau for Revenue (NBR)',
      authorityUrl: 'https://www.nbr.gov.bh',
      metaTax: 'VAT 10% · CIT 0%',
      metaCustoms: 'Duty 5% · Import VAT 10%',
      vat: {
        rate: 10,
        notes: [
          'Standard VAT rate is 10%. It rose from 5% on 1 January 2022 (VAT started on 1 January 2019).',
          'Registration is mandatory above BHD 37,500 of annual supplies; voluntary above BHD 18,750.',
          'No e-invoicing mandate is confirmed as of 30 December 2026.',
          'This tool applies the standard rate only. Zero-rated, exempt and out-of-scope supplies follow the VAT law.'
        ]
      },
      cit: {
        headline: '0%',
        shareRelevant: false,
        shareLabel: '',
        shareHelp: '',
        optionLabel: '',
        notes: [
          'No general corporate income tax today (0%). Oil and gas companies 46%.',
          'Draft CIT law passed the Shura Council on 27 December 2026 and awaits Royal ratification. If ratified: 0% up to BHD 200,000, 10% above, expected from FY2027 with first payments in 2028.',
          'No withholding tax today. The draft adds 5% on interest, royalties and services paid by non-government entities.',
          'DMTT at 15% from fiscal years starting on or after 1 January 2025 for MNE groups with global revenue of EUR 750m or more.',
          'DMTT return within 15 months of year end (18 months for the transition year).'
        ]
      },
      customs: {
        defaultRate: 5,
        rateNote: 'The GCC common rate of 5% applies on CIF. GCC exempt lines and protective rates apply; tobacco 100%. Confirm the 12-digit tariff line for your goods.',
        presets: [
          { rate: 5, label: '5% standard' },
          { rate: 0, label: '0% exempt line' },
          { rate: 100, label: '100% tobacco' }
        ],
        clearance: [
          'Electronic declaration through Ofoq; 1 working day for TMD-regulated products.',
          'Certificate of origin; a conformity certificate from the country of origin may be requested.',
          'Regulated products: GSO conformity certificate for vehicles, tyres, motorcycles and EVs; GCC type examination certificate for electrical appliances and toys.',
          'Original customs documents; a copy of the invoice is accepted with an undertaking to submit the original within 90 days. Records: 5 years.'
        ]
      }
    },

    KWT: {
      code: 'KWT',
      name: 'Kuwait',
      short: 'Kuwait',
      currency: 'KWD',
      authority: 'Kuwait Tax Authority',
      authorityName: 'Ministry of Finance and Kuwait Tax Authority',
      authorityUrl: 'https://www.mof.gov.kw',
      metaTax: 'VAT 0% · CIT 15%',
      metaCustoms: 'Duty 5% · No VAT',
      vat: {
        rate: 0,
        notes: [
          'Kuwait has not introduced VAT. The VAT rate is 0%.',
          'No VAT registration or VAT return applies today.',
          'No e-invoicing mandate has been announced.'
        ]
      },
      cit: {
        headline: '15%',
        shareRelevant: true,
        shareLabel: 'Non-GCC ownership share',
        shareHelp: 'Tax applies to foreign entities. Kuwaiti and GCC owned entities are not taxed in practice.',
        optionLabel: '',
        notes: [
          '15% flat on the net taxable profit of foreign entities carrying on business in Kuwait, including branches and permanent establishments.',
          'Kuwaiti and GCC owned entities are not taxed in practice.',
          'Zakat 1% of net profit for Kuwaiti shareholding companies; NLST 2.5% and KFAS 1% contributions apply to listed shareholding companies.',
          'No withholding tax regime.',
          'QDMTT at 15% for MNE groups with global revenue of EUR 750m or more, from fiscal years starting on or after 1 January 2025.',
          'Tax declaration is due by the 15th day of the 4th month after year end (15 April 2027 for FY ending 31 December 2026), payable in four instalments.'
        ]
      },
      customs: {
        defaultRate: 5,
        rateNote: 'The GCC common rate of 5% applies on CIF. GCC exempt lines and protective rates apply; tobacco 100%. Confirm the 12-digit tariff line for your goods.',
        presets: [
          { rate: 5, label: '5% standard' },
          { rate: 0, label: '0% exempt line' },
          { rate: 100, label: '100% tobacco' }
        ],
        clearance: [
          'The carrier or broker files the manifest and declaration electronically before arrival.',
          'KUCAS (PAI): Technical Evaluation Report and Technical Inspection Report issued before shipment; PAI clearance certificate based on a valid TIR.',
          'Certificate of origin and commercial invoice certified by the chamber of commerce in the exporting country.',
          'The importer must be a Kuwaiti national or a Kuwait-based broker registered with MoCI. Records: 5 years.'
        ]
      }
    }
  };

  var PRODUCTS = {
    '01': {
      no: '01',
      title: 'GCC Entry Starter Kit',
      price: 29,
      cover: 'product-01.png',
      cat: 'market-entry',
      catLabel: 'Market Entry',
      link: 'https://gccdesk.gumroad.com/l/gcc-entry-starter-kit',
      desc: 'Six Gulf markets, one working checklist: conformity, halal, documents and first meetings.'
    },
    '06': {
      no: '06',
      title: 'GCC Free Zones 2027',
      price: 29,
      cover: 'product-06.png',
      cat: 'market-entry',
      catLabel: 'Market Entry',
      link: 'https://gccdesk.gumroad.com/l/gcc-free-zones-guide-2027',
      desc: 'Compare 12 free zone and company setup routes across six markets before you pay an application fee.'
    },
    '07': {
      no: '07',
      title: 'GCC E-Invoice & VAT 2027',
      price: 29,
      cover: 'product-07.png',
      cat: 'compliance-tax',
      catLabel: 'Compliance & Tax',
      link: 'https://gccdesk.gumroad.com/l/gcc-e-invoicing-vat-2027',
      desc: 'VAT rates, thresholds and e-invoicing deadlines for six Gulf markets, tied to the authority that sets each rule.'
    },
    '12': {
      no: '12',
      title: 'GCC Customs & Import Compliance 2027',
      price: 29,
      cover: 'product-12.png',
      cat: 'trade-docs',
      catLabel: 'Trade & Docs',
      link: 'https://gccdesk.gumroad.com/l/gcc-customs-import-compliance-2027',
      desc: 'HS codes, the 12-digit tariff, duty, VAT and excise, origin and attestation, SABER, ECAS, G-Mark and KUCAS for six Gulf markets, with a landed cost calculator.'
    },
    '13': {
      no: '13',
      title: 'GCC Government Procurement & Local Content 2027',
      price: 29,
      cover: 'product-13.png',
      cat: 'trade-docs',
      catLabel: 'Trade & Docs',
      link: 'https://gccdesk.gumroad.com/l/gcc-government-procurement-2027',
      desc: 'Procurement law, portals, bid and performance bonds, IKTVA, ICV and local content scoring for six Gulf markets, with a bond calculator and a 40-point checklist.'
    },
    '14': {
      no: '14',
      title: 'GCC Data Protection & Cybersecurity 2027',
      price: 29,
      cover: 'product-14.png',
      cat: 'compliance-tax',
      catLabel: 'Compliance & Tax',
      link: 'https://gccdesk.gumroad.com/l/gcc-data-protection-cybersecurity-2027',
      desc: 'Data protection law, 72-hour breach clocks, cross-border transfer, data residency, fines and national cybersecurity controls for six Gulf markets, with a transfer model and a 40-point checklist.'
    },
    '15': {
      no: '15',
      title: 'GCC Commercial Agency, Distribution & Franchise 2027',
      price: 29,
      cover: 'product-15.png',
      cat: 'compliance-tax',
      catLabel: 'Compliance & Tax',
      link: 'https://gccdesk.gumroad.com/l/gcc-commercial-agency-franchise-2027',
      desc: 'Who may hold an agency, registration, exclusivity and parallel imports, termination and compensation exposure, notice periods and arbitration for six Gulf markets, with an exposure estimator and a 40-point checklist.'
    }
  };

  var QUESTIONS = [
    {
      id: 'q1',
      short: 'Company setup route',
      text: 'Are you still choosing where to register the company or which entry route to use?'
    },
    {
      id: 'q2',
      short: 'Government tenders',
      text: 'Will you bid on government tenders or supply public sector projects?'
    },
    {
      id: 'q3',
      short: 'Data and cybersecurity',
      text: 'Will you hold customer or employee personal data on systems used in the GCC?'
    },
    {
      id: 'q4',
      short: 'Commercial agency or franchise',
      text: 'Will a local partner act as your exclusive distributor, agent or franchisee?'
    },
    {
      id: 'q5',
      short: 'Imports and GCC invoicing',
      text: 'Will you import goods into the GCC or issue invoices to GCC business customers?'
    }
  ];

  var QUESTION_MAP = {
    q1: [{ id: '06', w: 2.0 }, { id: '01', w: 1.5 }],
    q2: [{ id: '13', w: 2.0 }],
    q3: [{ id: '14', w: 2.0 }],
    q4: [{ id: '15', w: 2.0 }],
    q5: [{ id: '12', w: 1.5 }, { id: '07', w: 1.5 }]
  };
  var ANSWER_WEIGHT = { yes: 2, maybe: 1, no: 0 };

  function toNumber(v) {
    if (typeof v === 'number') { return isFinite(v) ? v : 0; }
    if (v === null || v === undefined) { return 0; }
    var s = String(v).replace(/,/g, '').trim();
    if (s === '') { return 0; }
    var n = parseFloat(s);
    return isFinite(n) ? n : 0;
  }

  function round2(n) {
    var r = Math.round((n + Number.EPSILON) * 100) / 100;
    return r === 0 ? 0 : r;
  }

  function clamp(n, lo, hi) {
    return Math.min(hi, Math.max(lo, n));
  }

  function formatNumber(amount) {
    var n = Number(amount);
    if (!isFinite(n)) { n = 0; }
    var neg = n < 0;
    n = Math.abs(n);
    var s = n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (neg ? '-' : '') + s;
  }

  function formatMoney(amount, currency) {
    return currency + ' ' + formatNumber(amount);
  }

  function formatPct(v, digits) {
    var n = Number(v);
    if (!isFinite(n)) { n = 0; }
    var d = (digits === undefined) ? 2 : digits;
    return n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: d }) + '%';
  }

  /* ---------- Tool 1a: VAT ---------- */
  function vat(code, sales, inputVat) {
    var c = COUNTRIES[code];
    var net = Math.max(0, toNumber(sales));
    var rate = c.vat.rate;
    var credit = rate > 0 ? Math.max(0, toNumber(inputVat)) : 0;
    var output = round2(net * rate / 100);
    var payable = round2(output - credit);
    var gross = round2(net + output);
    return {
      code: code,
      currency: c.currency,
      rate: rate,
      net: round2(net),
      outputVat: output,
      inputVat: round2(credit),
      payable: payable,
      gross: gross,
      refund: payable < 0
    };
  }

  /* ---------- Tool 1b: Corporate tax ---------- */
  function corporateTax(code, profit, opts) {
    opts = opts || {};
    var c = COUNTRIES[code];
    var p = Math.max(0, toNumber(profit));
    var sharePct = (opts.foreignShare === undefined || opts.foreignShare === null || opts.foreignShare === '')
      ? 100
      : clamp(toNumber(opts.foreignShare), 0, 100);
    var f = sharePct / 100;

    var res = {
      code: code,
      currency: c.currency,
      profit: round2(p),
      tax: 0,
      effectiveRate: 0,
      badge: '',
      status: '',
      rows: []
    };

    if (code === 'KSA') {
      var ksaTax = round2(p * f * 0.20);
      res.tax = ksaTax;
      res.badge = '20% on the non-Saudi share';
      res.rows.push({ label: 'Non-Saudi share of taxable profit', value: round2(p * f) });
      res.rows.push({ label: 'Corporate income tax at 20%', value: ksaTax, strong: true });
      if (f < 1) {
        res.rows.push({
          label: 'Saudi and GCC share',
          text: 'Pays zakat, not CIT: 2.5% of the zakat base per Hijri year (2.5778% per Gregorian year). The zakat base is not the same as profit.'
        });
      }
      if (p > 0 && f === 0) {
        res.status = 'A wholly Saudi or GCC owned company pays zakat on its share, not CIT.';
      }
    } else if (code === 'UAE') {
      if (opts.option) {
        res.tax = 0;
        res.badge = 'Small Business Relief';
        res.status = 'Election where revenue is AED 3,000,000 or less. Extended to periods ending on or before 31 December 2029.';
        res.rows.push({ label: 'Taxable income', value: round2(p) });
        res.rows.push({ label: 'Corporate tax under Small Business Relief', value: 0, strong: true });
      } else {
        var over = Math.max(0, p - 375000);
        var uaeTax = round2(over * 0.09);
        res.tax = uaeTax;
        res.badge = '9% above AED 375,000';
        res.rows.push({ label: 'First AED 375,000 of taxable income at 0%', value: 0 });
        res.rows.push({ label: 'Taxable income above AED 375,000', value: round2(over) });
        res.rows.push({ label: 'Corporate tax at 9%', value: uaeTax, strong: true });
      }
    } else if (code === 'QAT') {
      var qatTax = round2(p * f * 0.10);
      res.tax = qatTax;
      res.badge = '10% flat';
      res.rows.push({ label: 'Foreign-owned share of Qatar-source taxable income', value: round2(p * f) });
      res.rows.push({ label: 'Corporate tax at 10% flat', value: qatTax, strong: true });
      if (f < 1) {
        res.rows.push({
          label: 'Qatari and GCC owned share',
          text: 'Entities wholly owned by Qatari and GCC nationals are not taxed.'
        });
      }
      if (p > 0 && f === 0) {
        res.status = 'A wholly Qatari or GCC owned entity is not taxed.';
      }
    } else if (code === 'OMN') {
      var omnRate = opts.option ? 3 : 15;
      var omnTax = round2(p * omnRate / 100);
      res.tax = omnTax;
      res.badge = omnRate + '% rate';
      res.rows.push({
        label: opts.option ? 'Small enterprise income tax at 3%' : 'Income tax at 15% on net taxable income',
        value: omnTax,
        strong: true
      });
      if (opts.option) {
        res.status = 'Small enterprise regime at 3%: OTA FAQ cites registered capital up to OMR 60,000, gross income up to OMR 150,000 and up to 25 workers.';
      }
    } else if (code === 'BHR') {
      var draftTax = p > 200000 ? round2((p - 200000) * 0.10) : 0;
      res.tax = 0;
      res.badge = '0% today';
      res.status = 'The draft CIT law (10% above BHD 200,000) passed the Shura Council on 27 December 2026 and awaits Royal ratification.';
      res.rows.push({ label: 'General corporate income tax today', value: 0, strong: true });
      res.rows.push({ label: 'If the draft law is ratified: 0% up to BHD 200,000', value: 0 });
      res.rows.push({ label: 'If the draft law is ratified: 10% above BHD 200,000', value: draftTax });
    } else if (code === 'KWT') {
      var kwtTax = round2(p * f * 0.15);
      res.tax = kwtTax;
      res.badge = '15% flat';
      res.rows.push({ label: 'Foreign entities share of net taxable profit', value: round2(p * f) });
      res.rows.push({ label: 'Corporate tax at 15% flat', value: kwtTax, strong: true });
      if (f < 1) {
        res.rows.push({
          label: 'Kuwaiti and GCC owned share',
          text: 'Kuwaiti and GCC owned entities are not taxed in practice.'
        });
      }
      if (p > 0 && f === 0) {
        res.status = 'Kuwaiti and GCC owned entities are not taxed in practice.';
      }
    }

    res.effectiveRate = p > 0 ? round2(res.tax / p * 100) : 0;
    return res;
  }

  /* ---------- Tool 2: Customs duty on CIF ---------- */
  function customs(code, goods, freight, dutyRate, excise) {
    var c = COUNTRIES[code];
    var g = Math.max(0, toNumber(goods));
    var fr = Math.max(0, toNumber(freight));
    var rate = Math.max(0, toNumber(dutyRate));
    var ex = Math.max(0, toNumber(excise));
    var cif = round2(g + fr);
    var duty = round2(cif * rate / 100);
    var vatBase = round2(cif + duty + ex);
    var importVat = round2(vatBase * c.vat.rate / 100);
    var total = round2(cif + duty + ex + importVat);
    var charges = round2(duty + ex + importVat);
    var effective = cif > 0 ? round2(charges / cif * 100) : 0;
    return {
      code: code,
      currency: c.currency,
      cif: cif,
      dutyRate: rate,
      duty: duty,
      excise: round2(ex),
      vatRate: c.vat.rate,
      vatBase: vatBase,
      importVat: importVat,
      charges: charges,
      total: total,
      effective: effective
    };
  }

  /* ---------- Tool 3: Entry Readiness Quick Check ---------- */
  function quickCheck(answers) {
    answers = answers || {};
    var answered = 0;
    var flagged = 0;
    var scores = {};
    var reasons = {};

    QUESTIONS.forEach(function (q) {
      var a = answers[q.id];
      if (a !== 'yes' && a !== 'maybe' && a !== 'no') { return; }
      answered++;
      if (a === 'yes' || a === 'maybe') { flagged++; }
      var factor = ANSWER_WEIGHT[a] / 2;
      if (factor <= 0) { return; }
      (QUESTION_MAP[q.id] || []).forEach(function (m) {
        scores[m.id] = (scores[m.id] || 0) + m.w * factor;
        if (!reasons[m.id]) { reasons[m.id] = []; }
        if (reasons[m.id].indexOf(q.short) === -1) { reasons[m.id].push(q.short); }
      });
    });

    var complete = answered === QUESTIONS.length;
    var ranked = Object.keys(scores).map(function (id) {
      return { id: id, score: round2(scores[id]), reasons: reasons[id] };
    }).sort(function (a, b) {
      if (b.score !== a.score) { return b.score - a.score; }
      return a.id < b.id ? -1 : 1;
    });

    var fallback = false;
    var picks = [];
    if (complete) {
      if (ranked.length === 0) {
        fallback = true;
        picks = [
          { id: '01', score: 0, reasons: [] },
          { id: '07', score: 0, reasons: [] }
        ];
      } else {
        picks = ranked.slice(0, 2);
      }
    }

    return {
      answered: answered,
      total: QUESTIONS.length,
      complete: complete,
      flagged: flagged,
      fallback: fallback,
      picks: picks
    };
  }

  return {
    REFERENCE_DATE: REFERENCE_DATE,
    CHECKED_DATES: CHECKED_DATES,
    DISCLAIMER: DISCLAIMER,
    ORDER: ORDER,
    COUNTRIES: COUNTRIES,
    PRODUCTS: PRODUCTS,
    QUESTIONS: QUESTIONS,
    QUESTION_MAP: QUESTION_MAP,
    vat: vat,
    corporateTax: corporateTax,
    customs: customs,
    quickCheck: quickCheck,
    toNumber: toNumber,
    round2: round2,
    formatNumber: formatNumber,
    formatMoney: formatMoney,
    formatPct: formatPct
  };
});
