(function () {
  window.BUY_OR_BYE_LOCALES = window.BUY_OR_BYE_LOCALES || {};

  // 연도별 대한민국 법정 최저시급 테이블 (추후 2028년 확정 시 1줄만 추가)
  const KRW_MIN_WAGE_BY_YEAR = {
    2026: 10320,
    2027: 10700
  };

  function getKrwMinWageForYear(year) {
    const y = Number(year) || new Date().getFullYear();
    const years = Object.keys(KRW_MIN_WAGE_BY_YEAR).map(Number).sort((a, b) => a - b);
    let resolved = KRW_MIN_WAGE_BY_YEAR[years[0]];
    for (const keyYear of years) {
      if (y >= keyYear) {
        resolved = KRW_MIN_WAGE_BY_YEAR[keyYear];
      }
    }
    return resolved;
  }

  const CURRENCIES = {
    KRW: {
      code: 'KRW',
      symbol: '₩',
      koSuffix: '원',
      decimals: 0,
      krwRate: 1,
      minHourly: 100,
      minMonthly: 10000,
      minAllowance: 3000,
      defaultHourlyWage: 10000,
      defaultMonthlySalary: 2500000,
      defaultMonthlyAllowance: 300000,
      quickAdds: [10000, 50000, 100000],
      quickLabelsKo: ['+1만', '+5만', '+10만'],
      quickLabelsIntl: ['+₩10k', '+₩50k', '+₩100k'],
      hourlyChips: [getKrwMinWageForYear(), 10000, 15000, 20000, 30000],
      monthlyChips: [2000000, 2500000, 3000000, 3500000, 4000000],
      monthlyChipLabelsKo: ['200만', '250만', '300만', '350만', '400만'],
      monthlyChipLabelsIntl: ['₩2M', '₩2.5M', '₩3M', '₩3.5M', '₩4M'],
      allowanceChips: [100000, 200000, 300000, 500000, 1000000],
      allowanceChipLabelsKo: ['10만', '20만', '30만', '50만', '100만'],
      allowanceChipLabelsIntl: ['₩100k', '₩200k', '₩300k', '₩500k', '₩1M'],
      levelThresholds: [0, 100000, 300000, 500000, 1000000, 2000000, 4000000, 6000000, 8000000, 10000000]
    },
    USD: {
      code: 'USD',
      symbol: '$',
      decimals: 2,
      krwRate: 1400,
      minHourly: 1,
      minMonthly: 100,
      minAllowance: 30,
      defaultHourlyWage: 20,
      defaultMonthlySalary: 4000,
      defaultMonthlyAllowance: 500,
      quickAdds: [10, 50, 100],
      quickLabelsIntl: ['+$10', '+$50', '+$100'],
      hourlyChips: [15, 20, 30, 50, 75],
      monthlyChips: [2500, 3500, 4500, 6000, 8000],
      monthlyChipLabelsIntl: ['$2.5k', '$3.5k', '$4.5k', '$6k', '$8k'],
      allowanceChips: [200, 350, 500, 800, 1200],
      allowanceChipLabelsIntl: ['$200', '$350', '$500', '$800', '$1.2k'],
      levelThresholds: [0, 100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000]
    },
    EUR: {
      code: 'EUR',
      symbol: '€',
      decimals: 2,
      krwRate: 1500,
      minHourly: 1,
      minMonthly: 100,
      minAllowance: 30,
      defaultHourlyWage: 15,
      defaultMonthlySalary: 3000,
      defaultMonthlyAllowance: 400,
      quickAdds: [10, 50, 100],
      quickLabelsIntl: ['+€10', '+€50', '+€100'],
      hourlyChips: [15, 20, 30, 45, 65],
      monthlyChips: [2000, 3000, 4000, 5000, 6000],
      monthlyChipLabelsIntl: ['€2k', '€3k', '€4k', '€5k', '€6k'],
      allowanceChips: [150, 300, 400, 700, 1000],
      allowanceChipLabelsIntl: ['€150', '€300', '€400', '€700', '€1k'],
      levelThresholds: [0, 100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000]
    },
    GBP: {
      code: 'GBP',
      symbol: '£',
      decimals: 2,
      krwRate: 1750,
      minHourly: 1,
      minMonthly: 100,
      minAllowance: 30,
      defaultHourlyWage: 15,
      defaultMonthlySalary: 3000,
      defaultMonthlyAllowance: 400,
      quickAdds: [10, 50, 100],
      quickLabelsIntl: ['+£10', '+£50', '+£100'],
      hourlyChips: [12, 15, 25, 40, 60],
      monthlyChips: [2000, 2500, 3500, 4500, 6000],
      monthlyChipLabelsIntl: ['£2k', '£2.5k', '£3.5k', '£4.5k', '£6k'],
      allowanceChips: [150, 250, 400, 600, 1000],
      allowanceChipLabelsIntl: ['£150', '£250', '£400', '£600', '£1k'],
      levelThresholds: [0, 100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000]
    },
    CAD: {
      code: 'CAD',
      symbol: 'C$',
      decimals: 2,
      krwRate: 1000,
      minHourly: 1,
      minMonthly: 100,
      minAllowance: 30,
      defaultHourlyWage: 22,
      defaultMonthlySalary: 4000,
      defaultMonthlyAllowance: 500,
      quickAdds: [10, 50, 100],
      quickLabelsIntl: ['+C$10', '+C$50', '+C$100'],
      hourlyChips: [18, 22, 35, 55, 80],
      monthlyChips: [2500, 3500, 4500, 6000, 8000],
      monthlyChipLabelsIntl: ['C$2.5k', 'C$3.5k', 'C$4.5k', 'C$6k', 'C$8k'],
      allowanceChips: [200, 350, 500, 800, 1200],
      allowanceChipLabelsIntl: ['C$200', 'C$350', 'C$500', 'C$800', 'C$1.2k'],
      levelThresholds: [0, 100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000]
    },
    AUD: {
      code: 'AUD',
      symbol: 'A$',
      decimals: 2,
      krwRate: 900,
      minHourly: 1,
      minMonthly: 100,
      minAllowance: 30,
      defaultHourlyWage: 28,
      defaultMonthlySalary: 4500,
      defaultMonthlyAllowance: 600,
      quickAdds: [10, 50, 100],
      quickLabelsIntl: ['+A$10', '+A$50', '+A$100'],
      hourlyChips: [25, 28, 40, 60, 90],
      monthlyChips: [3000, 4000, 5000, 7000, 9000],
      monthlyChipLabelsIntl: ['A$3k', 'A$4k', 'A$5k', 'A$7k', 'A$9k'],
      allowanceChips: [250, 400, 600, 1000, 1500],
      allowanceChipLabelsIntl: ['A$250', 'A$400', 'A$600', 'A$1k', 'A$1.5k'],
      levelThresholds: [0, 100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000]
    },
    JPY: {
      code: 'JPY',
      symbol: '¥',
      decimals: 0,
      krwRate: 9.5,
      minHourly: 100,
      minMonthly: 10000,
      minAllowance: 1000,
      defaultHourlyWage: 1200,
      defaultMonthlySalary: 250000,
      defaultMonthlyAllowance: 30000,
      quickAdds: [1000, 5000, 10000],
      quickLabelsIntl: ['+¥1,000', '+¥5,000', '+¥10,000'],
      hourlyChips: [1100, 1500, 2000, 3000, 5000],
      monthlyChips: [200000, 250000, 300000, 400000, 500000],
      monthlyChipLabelsJa: ['20万', '25万', '30万', '40万', '50万'],
      monthlyChipLabelsIntl: ['¥200k', '¥250k', '¥300k', '¥400k', '¥500k'],
      allowanceChips: [10000, 20000, 30000, 50000, 100000],
      allowanceChipLabelsJa: ['1万', '2万', '3万', '5万', '10万'],
      allowanceChipLabelsIntl: ['¥10k', '¥20k', '¥30k', '¥50k', '¥100k'],
      levelThresholds: [0, 10000, 30000, 50000, 100000, 200000, 400000, 600000, 800000, 1000000]
    },
    TWD: {
      code: 'TWD',
      symbol: 'NT$',
      decimals: 0,
      krwRate: 43,
      minHourly: 10,
      minMonthly: 1000,
      minAllowance: 300,
      defaultHourlyWage: 200,
      defaultMonthlySalary: 40000,
      defaultMonthlyAllowance: 6000,
      quickAdds: [300, 1000, 3000],
      quickLabelsIntl: ['+NT$300', '+NT$1k', '+NT$3k'],
      hourlyChips: [200, 250, 400, 600, 800],
      monthlyChips: [30000, 40000, 50000, 70000, 100000],
      monthlyChipLabelsZh: ['3萬', '4萬', '5萬', '7萬', '10萬'],
      monthlyChipLabelsIntl: ['30k', '40k', '50k', '70k', '100k'],
      allowanceChips: [3000, 5000, 8000, 12000, 20000],
      allowanceChipLabelsZh: ['3千', '5千', '8千', '1.2萬', '2萬'],
      allowanceChipLabelsIntl: ['3k', '5k', '8k', '12k', '20k'],
      levelThresholds: [0, 3000, 10000, 15000, 30000, 60000, 100000, 150000, 200000, 300000]
    },
    HKD: {
      code: 'HKD',
      symbol: 'HK$',
      decimals: 2,
      krwRate: 180,
      minHourly: 5,
      minMonthly: 500,
      minAllowance: 100,
      defaultHourlyWage: 70,
      defaultMonthlySalary: 18000,
      defaultMonthlyAllowance: 3000,
      quickAdds: [80, 300, 800],
      quickLabelsIntl: ['+HK$80', '+HK$300', '+HK$800'],
      hourlyChips: [50, 70, 120, 200, 300],
      monthlyChips: [15000, 20000, 30000, 45000, 60000],
      monthlyChipLabelsIntl: ['15k', '20k', '30k', '45k', '60k'],
      allowanceChips: [1500, 3000, 5000, 8000, 12000],
      allowanceChipLabelsIntl: ['1.5k', '3k', '5k', '8k', '12k'],
      levelThresholds: [0, 500, 1500, 3000, 6000, 12000, 25000, 40000, 60000, 80000]
    }
  };

  const SUPPORTED_LANGS = ['ko', 'en', 'ja', 'zh-TW'];
  const LANG_STORAGE_KEY = 'buy_or_bye_lang_v1';
  const CURRENCY_STORAGE_KEY = 'buy_or_bye_currency_v1';

  function normalizeLang(raw) {
    if (!raw) return null;
    const s = String(raw).trim().toLowerCase();
    if (s === 'ko' || s.startsWith('ko-')) return 'ko';
    if (s === 'ja' || s.startsWith('ja-')) return 'ja';
    if (s === 'zh' || s === 'zh-tw' || s === 'zh-hk' || s === 'zh-mo' || s.startsWith('zh-hant')) return 'zh-TW';
    if (s === 'en' || s.startsWith('en-')) return 'en';
    return null;
  }

  const EUROZONE_REGIONS = new Set([
    'IE', 'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'PT', 'FI',
    'GR', 'LU', 'SK', 'SI', 'EE', 'LV', 'LT', 'CY', 'MT', 'HR'
  ]);

  function detectCurrencyFromLocale(rawLocale, resolvedLang) {
    const s = String(rawLocale || '').trim().toUpperCase();
    const parts = s.split(/[-_]/);
    const region = parts.length >= 2 ? parts[parts.length - 1] : '';
    if (region === 'KR') return 'KRW';
    if (region === 'GB' || region === 'UK') return 'GBP';
    if (EUROZONE_REGIONS.has(region)) return 'EUR';
    if (region === 'CA') return 'CAD';
    if (region === 'AU') return 'AUD';
    if (region === 'JP') return 'JPY';
    if (region === 'TW') return 'TWD';
    if (region === 'HK' || region === 'MO') return 'HKD';
    if (region === 'US' || region === 'SG') return 'USD';
    if (resolvedLang === 'ko') return 'KRW';
    if (resolvedLang === 'ja') return 'JPY';
    if (resolvedLang === 'zh-TW') return 'TWD';
    return 'USD';
  }

  function detectInitialLocale() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = normalizeLang(params.get('lang'));
    const urlCurRaw = (params.get('cur') || '').trim().toUpperCase();
    const urlCur = CURRENCIES[urlCurRaw] ? urlCurRaw : null;

    let savedLang = null;
    let savedCur = null;
    try {
      savedLang = normalizeLang(localStorage.getItem(LANG_STORAGE_KEY));
      const c = (localStorage.getItem(CURRENCY_STORAGE_KEY) || '').trim().toUpperCase();
      if (CURRENCIES[c]) savedCur = c;
    } catch (_) {}

    const navLangs = (Array.isArray(navigator.languages) && navigator.languages.length > 0)
      ? navigator.languages
      : [navigator.language || 'en-US'];
    const primaryNav = navLangs[0] || 'en-US';
    let detectedLang = null;
    for (const candidate of navLangs) {
      const norm = normalizeLang(candidate);
      if (norm) {
        detectedLang = norm;
        break;
      }
    }
    const lang = urlLang || savedLang || detectedLang || 'en';
    const currency = urlCur || savedCur || detectCurrencyFromLocale(primaryNav, lang);
    return { lang, currency, fromUrlLang: Boolean(urlLang), fromUrlCur: Boolean(urlCur) };
  }

  function getCurrencyInfo(code) {
    return CURRENCIES[code] || CURRENCIES.USD;
  }

  function formatNumberValue(num, maxDecimals = 0) {
    const n = Number(num) || 0;
    if (maxDecimals > 0) {
      const rounded = Math.round(n * 100) / 100;
      const hasFraction = Math.abs(rounded - Math.trunc(rounded)) > 0.0001;
      return rounded.toLocaleString('en-US', {
        minimumFractionDigits: hasFraction ? 2 : 0,
        maximumFractionDigits: 2
      });
    }
    return Math.round(n).toLocaleString('en-US');
  }

  function formatMoney(amount, currencyCode, lang) {
    const cur = getCurrencyInfo(currencyCode);
    const safeAmount = Math.max(0, Number(amount) || 0);
    const numStr = formatNumberValue(safeAmount, cur.decimals);
    if (cur.code === 'KRW' && lang === 'ko') {
      return `${numStr}원`;
    }
    return `${cur.symbol}${numStr}`;
  }

  function toKrw(amount, currencyCode) {
    const cur = getCurrencyInfo(currencyCode);
    return (Number(amount) || 0) * cur.krwRate;
  }

  function fromKrw(krwAmount, currencyCode) {
    const cur = getCurrencyInfo(currencyCode);
    const raw = (Number(krwAmount) || 0) / cur.krwRate;
    if (cur.decimals === 0) {
      if (raw >= 1000) return Math.round(raw / 100) * 100;
      if (raw >= 100) return Math.round(raw / 10) * 10;
      return Math.max(1, Math.round(raw));
    }
    if (raw >= 100) return Math.round(raw / 10) * 10;
    if (raw >= 10) return Math.round(raw);
    return Math.round(raw * 100) / 100;
  }

  function parseCurrencyInput(rawStr, currencyCode) {
    const cur = getCurrencyInfo(currencyCode);
    const str = String(rawStr || '');
    if (cur.decimals === 0) {
      const digits = str.replace(/[^\d]/g, '');
      return digits ? parseInt(digits, 10) : 0;
    }
    let cleaned = str.replace(/[^\d.]/g, '');
    const firstDot = cleaned.indexOf('.');
    if (firstDot !== -1) {
      const intPart = cleaned.slice(0, firstDot);
      const decPart = cleaned.slice(firstDot + 1).replace(/\./g, '').slice(0, 2);
      cleaned = `${intPart}.${decPart}`;
    }
    const parsed = parseFloat(cleaned);
    return Number.isFinite(parsed) ? Math.round(parsed * 100) / 100 : 0;
  }

  function formatInputDisplay(rawStr, currencyCode) {
    const cur = getCurrencyInfo(currencyCode);
    const str = String(rawStr || '');
    if (cur.decimals === 0) {
      const digits = str.replace(/[^\d]/g, '');
      if (!digits) return '';
      return parseInt(digits, 10).toLocaleString('en-US');
    }
    const cleaned = str.replace(/[^\d.]/g, '');
    if (!cleaned) return '';
    const dotIdx = cleaned.indexOf('.');
    if (dotIdx === -1) {
      return parseInt(cleaned, 10).toLocaleString('en-US');
    }
    const intRaw = cleaned.slice(0, dotIdx);
    const decRaw = cleaned.slice(dotIdx + 1).replace(/\./g, '').slice(0, 2);
    const intFormatted = intRaw ? parseInt(intRaw, 10).toLocaleString('en-US') : '0';
    return `${intFormatted}.${decRaw}`;
  }

  function getLocaleBundle(lang) {
    return window.BUY_OR_BYE_LOCALES[lang] || window.BUY_OR_BYE_LOCALES.en || window.BUY_OR_BYE_LOCALES.ko || {};
  }

  function t(lang, key, vars) {
    const bundle = getLocaleBundle(lang);
    const fallback = window.BUY_OR_BYE_LOCALES.en || window.BUY_OR_BYE_LOCALES.ko || {};
    let str = bundle[key] !== undefined ? bundle[key] : (fallback[key] !== undefined ? fallback[key] : key);
    if (typeof str === 'string' && vars && typeof vars === 'object') {
      Object.keys(vars).forEach((k) => {
        str = str.replaceAll(`{${k}}`, String(vars[k]));
      });
    }
    return str;
  }

  window.BuyOrByeI18n = {
    KRW_MIN_WAGE_BY_YEAR,
    getKrwMinWageForYear,
    CURRENCIES,
    SUPPORTED_LANGS,
    LANG_STORAGE_KEY,
    CURRENCY_STORAGE_KEY,
    normalizeLang,
    detectCurrencyFromLocale,
    detectInitialLocale,
    getCurrencyInfo,
    formatNumberValue,
    formatMoney,
    toKrw,
    fromKrw,
    parseCurrencyInput,
    formatInputDisplay,
    getLocaleBundle,
    t
  };
})();
