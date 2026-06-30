import React, { useState, useEffect } from 'react';
import { 
  DollarSign, 
  RefreshCw, 
  ArrowLeftRight, 
  TrendingUp, 
  Calculator, 
  Briefcase, 
  Percent, 
  CheckCircle2, 
  HelpCircle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Code,
  Copy,
  Download
} from 'lucide-react';

interface CurrencyData {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

const SUPPORTED_CURRENCIES: CurrencyData[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', flag: '🇨🇭' },
  { code: 'AED', name: 'UAE Dirham', symbol: 'AED', flag: '🇦🇪' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳' },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', flag: '🇳🇿' },
];

const FALLBACK_RATES: Record<string, number> = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  AUD: 1.51,
  CAD: 1.36,
  JPY: 156.42,
  INR: 83.50,
  SGD: 1.35,
  CHF: 0.90,
  AED: 3.67,
  CNY: 7.24,
  NZD: 1.63,
};

export default function CurrencyConverter() {
  const [amount, setAmount] = useState<string>('1000');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('INR');
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>('Using cache');
  
  // Fee Estimator States
  const [feePercentage, setFeePercentage] = useState<number>(0);
  const [activeSubTab, setActiveSubTab] = useState<'calculator' | 'matrix' | 'retainers' | 'json'>('calculator');
  const [viewAsJSON, setViewAsJSON] = useState<boolean>(false);
  const [copiedJSON, setCopiedJSON] = useState<boolean>(false);
  const [copiedRegistry, setCopiedRegistry] = useState<boolean>(false);

  const fetchRates = async (isManual = false) => {
    if (isManual) setRefreshing(true);
    else setLoading(true);
    
    setError(null);
    try {
      // Fetch latest USD rates from standard public free exchange rates API (does not require keys)
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      if (!res.ok) throw new Error('API response error');
      const data = await res.json();
      
      if (data && data.rates) {
        setRates(data.rates);
        const dateStr = new Date(data.time_last_update_utc || Date.now()).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          timeZoneName: 'short'
        });
        setLastUpdated(dateStr);
      }
    } catch (err) {
      console.warn('Failed to fetch real-time exchange rates, using local high-fidelity seeds:', err);
      setError('Could not connect to live currency exchange. Using baseline local market rates.');
      setLastUpdated('Baseline Seed');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  // Safe Conversion math based on USD rates structure
  const getRate = (from: string, to: string) => {
    const fromRate = rates[from] || FALLBACK_RATES[from] || 1;
    const toRate = rates[to] || FALLBACK_RATES[to] || 1;
    return toRate / fromRate;
  };

  const currentRate = getRate(fromCurrency, toCurrency);
  const numericAmount = parseFloat(amount) || 0;
  
  // Calculate direct conversion and conversion with fee
  const rawConverted = numericAmount * currentRate;
  const transactionFee = rawConverted * (feePercentage / 100);
  const finalConverted = rawConverted + transactionFee;

  const currentFrom = SUPPORTED_CURRENCIES.find(c => c.code === fromCurrency) || SUPPORTED_CURRENCIES[0];
  const currentTo = SUPPORTED_CURRENCIES.find(c => c.code === toCurrency) || SUPPORTED_CURRENCIES[1];

  const conversionJSON = JSON.stringify({
    conversion: {
      from: {
        code: fromCurrency,
        name: currentFrom.name,
        symbol: currentFrom.symbol
      },
      to: {
        code: toCurrency,
        name: currentTo.name,
        symbol: currentTo.symbol
      },
      input_amount: numericAmount,
      exchange_rate: parseFloat(currentRate.toFixed(6)),
      raw_converted_amount: parseFloat(rawConverted.toFixed(4)),
      fee_adjustment: {
        percentage: feePercentage,
        calculated_fee: parseFloat(transactionFee.toFixed(4))
      },
      total_estimated_inbound: parseFloat(finalConverted.toFixed(4)),
      calculation_timestamp: new Date().toISOString(),
      index_status: lastUpdated
    }
  }, null, 2);

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(conversionJSON);
    setCopiedJSON(true);
    setTimeout(() => setCopiedJSON(false), 2000);
  };

  const handleDownloadJSON = () => {
    const blob = new Blob([conversionJSON], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fx-conversion-${fromCurrency}-to-${toCurrency}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Blackstone Retainer presets
  const RETAINERS = [
    { name: 'Starter Executive Retainer', valueUSD: 2500, desc: 'Topical SEO Maps + Core Social Campaigns' },
    { name: 'Flagship Growth Retainer', valueUSD: 5000, desc: 'Omnichannel Expansion + Full Funnel Auditing' },
    { name: 'Corporate Dominance Package', valueUSD: 10000, desc: 'Cinematic Visual Ads + Daily Scaling Audits' },
  ];

  return (
    <div className="bg-[#FAF9F6] py-24 px-4 relative overflow-hidden" id="currency-converter-section">
      <div className="absolute inset-0 bg-radial pointer-events-none opacity-40" />
      
      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        
        {/* Title Block */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-[#3F5E4D]/20 bg-[#3F5E4D]/5">
            <TrendingUp className="w-3.5 h-3.5 text-[#3F5E4D]" />
            <span className="text-[9px] font-mono tracking-[0.25em] text-[#3F5E4D] uppercase font-bold">EXECUTIVE DECK</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extralight text-[#1C2521] tracking-tight">
            International FX <span className="italic font-light text-[#3F5E4D]">Converter</span>
          </h2>
          <p className="text-[#4D5C54] font-sans text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
            Calculate conversions across major international corporate currencies instantly with live bank-rate indexes and customized transaction fee adjustments.
          </p>
        </div>

        {/* Dynamic Tool Navigation Tab Row */}
        <div className="flex justify-center border-b border-[#3F5E4D]/10 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveSubTab('calculator')}
            className={`px-5 py-3 font-sans font-bold text-xs tracking-widest uppercase transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2 border-b-2 ${
              activeSubTab === 'calculator' 
                ? 'text-[#3F5E4D] border-[#3F5E4D]' 
                : 'text-[#72847B] border-transparent hover:text-[#1C2521]'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Calculator</span>
          </button>
          <button
            onClick={() => setActiveSubTab('matrix')}
            className={`px-5 py-3 font-sans font-bold text-xs tracking-widest uppercase transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2 border-b-2 ${
              activeSubTab === 'matrix' 
                ? 'text-[#3F5E4D] border-[#3F5E4D]' 
                : 'text-[#72847B] border-transparent hover:text-[#1C2521]'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Market Rate Matrix</span>
          </button>
          <button
            onClick={() => setActiveSubTab('retainers')}
            className={`px-5 py-3 font-sans font-bold text-xs tracking-widest uppercase transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2 border-b-2 ${
              activeSubTab === 'retainers' 
                ? 'text-[#3F5E4D] border-[#3F5E4D]' 
                : 'text-[#72847B] border-transparent hover:text-[#1C2521]'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Retainer Calculator</span>
          </button>
          <button
            onClick={() => setActiveSubTab('json')}
            className={`px-5 py-3 font-sans font-bold text-xs tracking-widest uppercase transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2 border-b-2 ${
              activeSubTab === 'json' 
                ? 'text-[#3F5E4D] border-[#3F5E4D]' 
                : 'text-[#72847B] border-transparent hover:text-[#1C2521]'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>JSON API Payload</span>
          </button>
        </div>

        {/* API Sync & Error Banners */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-[#F3F2EC] border border-[#3F5E4D]/10 p-3 text-xs text-[#4D5C54] gap-3">
          <div className="flex items-center space-x-2">
            <Clock className="w-3.5 h-3.5 text-[#3F5E4D]" />
            <span>
              Live Market Rate Index Status: <strong className="text-[#1C2521] font-mono">{lastUpdated}</strong>
            </span>
          </div>
          <button
            onClick={() => fetchRates(true)}
            disabled={refreshing || loading}
            className="self-start sm:self-auto px-3 py-1 bg-[#3F5E4D] text-[#FAF9F6] text-[10px] font-mono tracking-widest uppercase font-bold hover:bg-[#273E31] transition-all flex items-center space-x-1.5 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'SYNCING...' : 'FORCE SYNC RATE'}</span>
          </button>
        </div>

        {error && (
          <div className="p-4 bg-amber-50 border border-amber-200/50 text-amber-800 text-xs font-sans leading-relaxed flex items-start space-x-2">
            <HelpCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-600" />
            <span>{error}</span>
          </div>
        )}

        {/* SUBTAB 1: DYNAMIC CALCULATOR VIEW */}
        {activeSubTab === 'calculator' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Input & Swap Controls Panel */}
            <div className="md:col-span-7 bg-[#F3F2EC] border border-[#3F5E4D]/10 p-6 sm:p-8 space-y-6 shadow-sm">
              <h3 className="font-serif text-xl font-light text-[#1C2521]">Convert Currency</h3>
              
              <div className="space-y-4">
                {/* Amount Input */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest text-[#72847B] uppercase block font-bold">
                    TRANSACTION AMOUNT
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4D5C54] font-serif text-lg font-light">
                      {currentFrom.symbol}
                    </span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter amount..."
                      className="w-full bg-white border border-[#3F5E4D]/15 pl-9 pr-4 py-3.5 text-base font-sans font-medium text-[#1C2521] focus:outline-none focus:border-[#3F5E4D]"
                    />
                  </div>
                </div>

                {/* Currency Dropdowns with Swap Button */}
                <div className="grid grid-cols-1 sm:grid-cols-9 items-center gap-4">
                  {/* From Currency Selector */}
                  <div className="sm:col-span-4 space-y-1.5">
                    <label className="text-[9px] font-mono tracking-widest text-[#72847B] uppercase block font-bold">
                      FROM CURRENCY
                    </label>
                    <select
                      value={fromCurrency}
                      onChange={(e) => setFromCurrency(e.target.value)}
                      className="w-full bg-white border border-[#3F5E4D]/15 px-3 py-3 text-xs text-[#1C2521] focus:outline-none focus:border-[#3F5E4D] h-[46px]"
                    >
                      {SUPPORTED_CURRENCIES.map((cur) => (
                        <option key={cur.code} value={cur.code}>
                          {cur.flag} {cur.code} - {cur.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Swap Button Icon */}
                  <div className="sm:col-span-1 flex justify-center pt-5 sm:pt-4">
                    <button
                      onClick={handleSwap}
                      className="p-2.5 border border-[#3F5E4D]/20 bg-white text-[#3F5E4D] hover:bg-[#3F5E4D] hover:text-white transition-all rounded-none cursor-pointer"
                      title="Swap currencies"
                    >
                      <ArrowLeftRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* To Currency Selector */}
                  <div className="sm:col-span-4 space-y-1.5">
                    <label className="text-[9px] font-mono tracking-widest text-[#72847B] uppercase block font-bold">
                      TO CURRENCY
                    </label>
                    <select
                      value={toCurrency}
                      onChange={(e) => setToCurrency(e.target.value)}
                      className="w-full bg-white border border-[#3F5E4D]/15 px-3 py-3 text-xs text-[#1C2521] focus:outline-none focus:border-[#3F5E4D] h-[46px]"
                    >
                      {SUPPORTED_CURRENCIES.map((cur) => (
                        <option key={cur.code} value={cur.code}>
                          {cur.flag} {cur.code} - {cur.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Wire Transfer/Invoicing Fee Adjustment Selector */}
                <div className="space-y-2 pt-2 border-t border-[#3F5E4D]/10">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] font-mono tracking-widest text-[#72847B] uppercase font-bold flex items-center space-x-1">
                      <Percent className="w-3 h-3 text-[#3F5E4D]" />
                      <span>Invoicing FX Fee Adjustment</span>
                    </label>
                    <span className="text-[10px] font-mono text-[#3F5E4D] font-bold">+{feePercentage}%</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { val: 0, label: '0% (Standard)' },
                      { val: 1.5, label: '1.5% (ACH/Local)' },
                      { val: 3, label: '3% (Credit Card)' },
                      { val: 4.5, label: '4.5% (Wire/Cross)' }
                    ].map((btn) => (
                      <button
                        key={btn.val}
                        type="button"
                        onClick={() => setFeePercentage(btn.val)}
                        className={`py-2 text-[10px] font-sans font-semibold tracking-wider uppercase transition-colors border cursor-pointer ${
                          feePercentage === btn.val
                            ? 'bg-[#3F5E4D] text-[#FAF9F6] border-[#3F5E4D]'
                            : 'bg-white text-[#4D5C54] border-[#3F5E4D]/15 hover:border-[#3F5E4D]'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-[#72847B] leading-relaxed">
                    Most banking institutions impose wire-transfer spread overhead. Select an adjustment rate to reflect total invoice costs accurately.
                  </p>
                </div>

              </div>

            </div>

            {/* Results Display Panel */}
            <div className="md:col-span-5 bg-white border border-[#3F5E4D]/10 p-6 sm:p-8 space-y-6 shadow-sm flex flex-col justify-between h-full min-h-[420px]" id="results-display-panel">
              
              <div className="space-y-6 flex-1 flex flex-col">
                {/* Header view controller toggle */}
                <div className="flex items-center justify-between border-b border-[#3F5E4D]/10 pb-3">
                  <span className="text-[9px] font-mono text-[#72847B] uppercase tracking-wider font-bold">CONVERSION STATEMENT</span>
                  <div className="flex bg-[#F3F2EC] p-0.5 border border-[#3F5E4D]/10 rounded-none text-[9px] font-mono">
                    <button
                      onClick={() => setViewAsJSON(false)}
                      className={`px-2.5 py-1 font-bold tracking-wider uppercase transition-all cursor-pointer ${!viewAsJSON ? 'bg-[#3F5E4D] text-[#FAF9F6]' : 'text-[#72847B] hover:text-[#1C2521]'}`}
                    >
                      VISUAL
                    </button>
                    <button
                      onClick={() => setViewAsJSON(true)}
                      className={`px-2.5 py-1 font-bold tracking-wider uppercase transition-all cursor-pointer flex items-center space-x-1 ${viewAsJSON ? 'bg-[#3F5E4D] text-[#FAF9F6]' : 'text-[#72847B] hover:text-[#1C2521]'}`}
                    >
                      <Code className="w-2.5 h-2.5" />
                      <span>JSON</span>
                    </button>
                  </div>
                </div>

                {!viewAsJSON ? (
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-sm font-sans text-[#4D5C54] leading-relaxed mt-2">
                        <span className="font-mono text-[#1C2521] font-semibold">{numericAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span> {currentFrom.code} equals
                      </div>
                      <div className="font-serif text-3xl sm:text-4xl text-[#3F5E4D] font-light tracking-tight mt-1">
                        {finalConverted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {currentTo.symbol}
                      </div>
                      <div className="text-[10px] font-mono text-[#72847B] mt-1">
                        {currentTo.name} ({currentTo.code})
                      </div>
                    </div>

                    <div className="space-y-3.5 pt-4 border-t border-[#3F5E4D]/10 text-xs">
                      <div className="flex justify-between items-center py-1">
                        <span className="text-[#72847B]">Base Interbank Rate</span>
                        <span className="font-mono text-[#1C2521] font-bold">
                          1 {fromCurrency} = {currentRate.toFixed(4)} {toCurrency}
                        </span>
                      </div>
                      
                      {feePercentage > 0 && (
                        <>
                          <div className="flex justify-between items-center py-1">
                            <span className="text-[#72847B]">Raw Calculated Amount</span>
                            <span className="font-mono text-[#4D5C54]">
                              {rawConverted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {currentTo.code}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-1">
                            <span className="text-[#72847B]">Spread Fee Weight ({feePercentage}%)</span>
                            <span className="font-mono text-amber-700 font-bold">
                              +{transactionFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {currentTo.code}
                            </span>
                          </div>
                        </>
                      )}

                      <div className="flex justify-between items-center pt-2 border-t border-dashed border-[#3F5E4D]/10 text-sm font-semibold text-[#1C2521]">
                        <span>Total Estimated Inbound</span>
                        <span className="font-mono text-[#3F5E4D] text-base">
                          {finalConverted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {currentTo.code}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 flex-1 flex flex-col justify-between mt-2">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-[#3F5E4D] font-bold">RAW API PAYLOAD</span>
                        <div className="flex space-x-2">
                          <button
                            onClick={handleCopyJSON}
                            className="p-1.5 bg-[#F3F2EC] hover:bg-[#3F5E4D]/10 border border-[#3F5E4D]/15 text-[#3F5E4D] transition-all flex items-center space-x-1 text-[9px] font-mono font-bold cursor-pointer"
                            title="Copy JSON block to clipboard"
                          >
                            <Copy className="w-3 h-3" />
                            <span>{copiedJSON ? 'COPIED!' : 'COPY'}</span>
                          </button>
                          <button
                            onClick={handleDownloadJSON}
                            className="p-1.5 bg-[#F3F2EC] hover:bg-[#3F5E4D]/10 border border-[#3F5E4D]/15 text-[#3F5E4D] transition-all flex items-center space-x-1 text-[9px] font-mono font-bold cursor-pointer"
                            title="Download conversion.json"
                          >
                            <Download className="w-3 h-3" />
                            <span>EXPORT</span>
                          </button>
                        </div>
                      </div>
                      <pre className="bg-[#1C2521] text-[#A3BE8C] text-[10px] p-4 font-mono overflow-x-auto rounded-none border border-[#3F5E4D]/25 select-all max-h-[220px] scrollbar-thin leading-relaxed">
                        {conversionJSON}
                      </pre>
                    </div>
                    
                    <p className="text-[10px] text-[#72847B] font-sans italic leading-relaxed pt-2 border-t border-[#3F5E4D]/5">
                      💡 Load this structured JSON payload into invoice ledger automation, webhooks, or bookkeeping software.
                    </p>
                  </div>
                )}
              </div>

              {/* Conversion Pitch Card */}
              <div className="mt-8 p-4 bg-[#F3F2EC] border border-[#3F5E4D]/10 space-y-2">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3F5E4D]" />
                  <span className="text-[10px] font-sans font-bold tracking-wider text-[#1C2521] uppercase">Locked FX Invoicing</span>
                </div>
                <p className="text-[10px] text-[#4D5C54] leading-relaxed">
                  We guarantee direct spot rates for all monthly digital campaigns. Retainers are billed cleanly in USD or your verified local corporate equivalent using daily weighted averages.
                </p>
              </div>

            </div>

          </div>

          {/* Quick USD to INR Conversion Chart & Presets */}
          <div className="bg-white border border-[#3F5E4D]/10 p-6 sm:p-8 space-y-4 shadow-sm" id="usd-inr-quick-reference">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#3F5E4D]/10 pb-4 gap-4">
              <div>
                <h4 className="font-serif text-lg text-[#1C2521] font-light flex items-center space-x-2">
                  <span>💵 Quick USD to INR Conversion Table</span>
                </h4>
                <p className="text-[11px] text-[#72847B] mt-1">
                  Instant baseline calculations based on current exchange rate of <strong className="text-[#3F5E4D]">{getRate('USD', 'INR').toFixed(4)} ₹ / $</strong>. Click any row to load into the interactive calculator.
                </p>
              </div>
              <button
                onClick={() => {
                  setFromCurrency('USD');
                  setToCurrency('INR');
                }}
                className="px-3.5 py-1.5 bg-[#3F5E4D]/10 hover:bg-[#3F5E4D]/20 text-[#3F5E4D] border border-[#3F5E4D]/20 font-mono text-[9px] tracking-wider uppercase font-bold transition-all cursor-pointer"
              >
                SET CALCULATOR TO USD ➔ INR
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              {/* Popular Small/Medium Amounts */}
              <div className="space-y-1.5">
                <div className="grid grid-cols-3 font-mono text-[9px] text-[#72847B] uppercase tracking-wider font-bold border-b border-[#3F5E4D]/5 pb-1.5 px-2">
                  <span>USD ($)</span>
                  <span className="text-right">Exchange Rate</span>
                  <span className="text-right">INR (₹)</span>
                </div>
                {[1, 5, 10, 50, 100, 250].map((val) => {
                  const rate = getRate('USD', 'INR');
                  const valueINR = val * rate;
                  return (
                    <button
                      key={val}
                      onClick={() => {
                        setAmount(val.toString());
                        setFromCurrency('USD');
                        setToCurrency('INR');
                      }}
                      className="w-full grid grid-cols-3 text-xs text-left py-2 px-2 hover:bg-[#F3F2EC] transition-colors border border-transparent hover:border-[#3F5E4D]/10 font-sans group text-[#4D5C54] cursor-pointer"
                    >
                      <span className="font-mono text-[#1C2521] font-semibold">${val}</span>
                      <span className="text-right text-gray-400 font-mono text-[10px]">{rate.toFixed(2)}</span>
                      <span className="text-right text-[#3F5E4D] font-mono font-bold group-hover:underline">
                        ₹{valueINR.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Popular Large Corporate/Agency Amounts */}
              <div className="space-y-1.5">
                <div className="grid grid-cols-3 font-mono text-[9px] text-[#72847B] uppercase tracking-wider font-bold border-b border-[#3F5E4D]/5 pb-1.5 px-2">
                  <span>USD ($)</span>
                  <span className="text-right">Exchange Rate</span>
                  <span className="text-right">INR (₹)</span>
                </div>
                {[500, 1000, 2500, 5000, 10000, 25000].map((val) => {
                  const rate = getRate('USD', 'INR');
                  const valueINR = val * rate;
                  return (
                    <button
                      key={val}
                      onClick={() => {
                        setAmount(val.toString());
                        setFromCurrency('USD');
                        setToCurrency('INR');
                      }}
                      className="w-full grid grid-cols-3 text-xs text-left py-2 px-2 hover:bg-[#F3F2EC] transition-colors border border-transparent hover:border-[#3F5E4D]/10 font-sans group text-[#4D5C54] cursor-pointer"
                    >
                      <span className="font-mono text-[#1C2521] font-semibold">${val.toLocaleString()}</span>
                      <span className="text-right text-gray-400 font-mono text-[10px]">{rate.toFixed(2)}</span>
                      <span className="text-right text-[#3F5E4D] font-mono font-bold group-hover:underline">
                        ₹{valueINR.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}

        {/* SUBTAB 2: MARKET RATE MATRIX */}
        {activeSubTab === 'matrix' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#3F5E4D]/10 pb-4 gap-4">
              <div>
                <h3 className="font-serif text-xl font-light text-[#1C2521]">Corporate Spot Rate Matrix</h3>
                <p className="text-xs text-[#72847B] mt-0.5">
                  Comparing baseline currency <strong className="text-[#3F5E4D]">{fromCurrency}</strong> against major worldwide commerce exchanges.
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono text-[#72847B] uppercase font-bold">Selected Reference:</span>
                <select
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                  className="bg-white border border-[#3F5E4D]/15 px-2 py-1 text-xs text-[#1C2521] focus:outline-none focus:border-[#3F5E4D]"
                >
                  {SUPPORTED_CURRENCIES.map((cur) => (
                    <option key={cur.code} value={cur.code}>
                      {cur.flag} {cur.code} Base
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {SUPPORTED_CURRENCIES.filter(c => c.code !== fromCurrency).map((cur) => {
                const exchangeRate = getRate(fromCurrency, cur.code);
                const inverseRate = getRate(cur.code, fromCurrency);
                // Simulate simple index trends (using seed logic based on codes to keep it consistent)
                const isPositiveTrend = (cur.code.charCodeAt(0) + cur.code.charCodeAt(1)) % 2 === 0;

                return (
                  <div 
                    key={cur.code}
                    className="bg-[#F3F2EC] border border-[#3F5E4D]/10 p-4.5 flex flex-col justify-between space-y-4 hover:border-[#3F5E4D]/30 transition-all shadow-xs"
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-0.5">
                        <span className="text-base">{cur.flag}</span>
                        <span className="text-xs font-sans font-bold text-[#1C2521] ml-2">{cur.code}</span>
                      </div>
                      <div className={`flex items-center space-x-0.5 text-[10px] font-mono ${isPositiveTrend ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isPositiveTrend ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                        <span>{isPositiveTrend ? '+0.12%' : '-0.08%'}</span>
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-[#72847B] uppercase font-mono tracking-wider">Spot Index</div>
                      <div className="text-lg font-serif font-light text-[#1C2521] tracking-tight mt-0.5">
                        {cur.symbol}{exchangeRate.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                      </div>
                      <div className="text-[9px] text-[#72847B] font-mono mt-1">
                        1 {cur.code} = {inverseRate.toFixed(4)} {fromCurrency}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SUBTAB 3: BLACKSTONE RETAINER ESTIMATES */}
        {activeSubTab === 'retainers' && (
          <div className="space-y-6">
            <div className="border-b border-[#3F5E4D]/10 pb-4">
              <h3 className="font-serif text-xl font-light text-[#1C2521]">Blackstone Corporate Retainer Estimates</h3>
              <p className="text-xs text-[#72847B] mt-0.5">
                Convert our standard professional service retainers immediately into your regional corporate currency.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {RETAINERS.map((ret, idx) => {
                const convertedRetValue = ret.valueUSD * getRate('USD', toCurrency);
                const withAdjustedInvoicing = convertedRetValue * (1 + feePercentage / 100);

                return (
                  <div 
                    key={idx}
                    className="bg-white border border-[#3F5E4D]/10 p-6 flex flex-col justify-between space-y-6 hover:border-[#3F5E4D] transition-all shadow-sm"
                  >
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-[#3F5E4D] uppercase tracking-widest px-2.5 py-1 bg-[#3F5E4D]/5 border border-[#3F5E4D]/10 inline-block">
                        AGENCY SERVICE TIER
                      </span>
                      <h4 className="font-serif font-light text-lg text-[#1C2521]">{ret.name}</h4>
                      <p className="text-xs text-[#72847B] leading-relaxed">{ret.desc}</p>
                    </div>

                    <div className="pt-4 border-t border-[#3F5E4D]/5 space-y-1">
                      <div className="text-[10px] text-[#72847B] uppercase font-mono tracking-wider">USD Index Rate</div>
                      <div className="text-base text-gray-500 line-through font-mono">
                        ${ret.valueUSD.toLocaleString()} USD
                      </div>
                      <div className="text-[10px] text-[#72847B] uppercase font-mono tracking-wider mt-2">Local Exchange Value</div>
                      <div className="text-2xl font-serif text-[#3F5E4D] tracking-tight">
                        {currentTo.symbol}{withAdjustedInvoicing.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                      </div>
                      <div className="text-[9px] text-[#72847B] font-mono">
                        Including optional {feePercentage}% transactional weighting.
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setAmount(ret.valueUSD.toString());
                        setFromCurrency('USD');
                        setActiveSubTab('calculator');
                      }}
                      className="w-full py-2 bg-[#F3F2EC] hover:bg-[#3F5E4D] hover:text-[#FAF9F6] text-[#3F5E4D] text-[10px] font-mono tracking-widest uppercase font-bold transition-all cursor-pointer border border-[#3F5E4D]/10 hover:border-[#3F5E4D]"
                    >
                      LOAD INTO CALCULATOR
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SUBTAB 4: JSON DATA ENGINE */}
        {activeSubTab === 'json' && (
          <div className="space-y-6" id="json-data-engine">
            <div className="border-b border-[#3F5E4D]/10 pb-4">
              <h3 className="font-serif text-xl font-light text-[#1C2521]">Blackstone FX API & Schema Playground</h3>
              <p className="text-xs text-[#72847B] mt-0.5">
                Inspect, modify, and query our dynamic FX and currency rate profiles as clean, machine-readable JSON payloads.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Interactive Parameters & Active Payload */}
              <div className="lg:col-span-6 space-y-6">
                <div className="bg-white border border-[#3F5E4D]/10 p-5 space-y-4 shadow-sm" id="playground-parameters">
                  <h4 className="text-xs font-mono text-[#3F5E4D] uppercase font-bold tracking-wider">Playground Parameters</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[9px] text-gray-500 uppercase tracking-wider mb-1.5">FROM CURRENCY</label>
                      <select
                        value={fromCurrency}
                        onChange={(e) => setFromCurrency(e.target.value)}
                        className="w-full bg-[#F3F2EC] border border-[#3F5E4D]/10 px-3 py-2 text-xs font-sans text-[#1C2521] focus:outline-none focus:border-[#3F5E4D]"
                      >
                        {SUPPORTED_CURRENCIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.code} - {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] text-gray-500 uppercase tracking-wider mb-1.5">TO CURRENCY</label>
                      <select
                        value={toCurrency}
                        onChange={(e) => setToCurrency(e.target.value)}
                        className="w-full bg-[#F3F2EC] border border-[#3F5E4D]/10 px-3 py-2 text-xs font-sans text-[#1C2521] focus:outline-none focus:border-[#3F5E4D]"
                      >
                        {SUPPORTED_CURRENCIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.code} - {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[9px] text-gray-500 uppercase tracking-wider mb-1.5">CONVERSION AMOUNT</label>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-[#F3F2EC] border border-[#3F5E4D]/10 px-3 py-2 text-xs font-mono text-[#1C2521] focus:outline-none focus:border-[#3F5E4D]"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] text-gray-500 uppercase tracking-wider mb-1.5">TRANSACTION FEE (%)</label>
                      <select
                        value={feePercentage}
                        onChange={(e) => setFeePercentage(parseFloat(e.target.value))}
                        className="w-full bg-[#F3F2EC] border border-[#3F5E4D]/10 px-3 py-2 text-xs font-mono text-[#1C2521] focus:outline-none focus:border-[#3F5E4D]"
                      >
                        {[0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 5.0].map((val) => (
                          <option key={val} value={val}>
                            {val.toFixed(1)}%
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-[#3F5E4D]/10 p-5 space-y-3 shadow-sm" id="active-conversion-json-view">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono text-[#3F5E4D] uppercase font-bold tracking-wider">active_conversion.json</h4>
                    <div className="flex space-x-2">
                      <button
                        onClick={handleCopyJSON}
                        className="p-1.5 bg-[#F3F2EC] hover:bg-[#3F5E4D]/10 border border-[#3F5E4D]/15 text-[#3F5E4D] transition-all flex items-center space-x-1.5 text-[9px] font-mono font-bold cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copiedJSON ? 'COPIED!' : 'COPY'}</span>
                      </button>
                      <button
                        onClick={handleDownloadJSON}
                        className="p-1.5 bg-[#F3F2EC] hover:bg-[#3F5E4D]/10 border border-[#3F5E4D]/15 text-[#3F5E4D] transition-all flex items-center space-x-1.5 text-[9px] font-mono font-bold cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>EXPORT</span>
                      </button>
                    </div>
                  </div>

                  <pre className="bg-[#1C2521] text-[#A3BE8C] text-[10px] sm:text-xs p-4 font-mono overflow-x-auto rounded-none border border-[#3F5E4D]/25 select-all max-h-[300px] scrollbar-thin leading-relaxed">
                    {conversionJSON}
                  </pre>
                </div>
              </div>

              {/* Right Column: Full System Registry Payload */}
              <div className="lg:col-span-6 space-y-6">
                <div className="bg-white border border-[#3F5E4D]/10 p-5 space-y-3 shadow-sm flex flex-col h-full justify-between" id="full-registry-json-view">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-[#3F5E4D]/10 mb-4">
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-mono text-[#3F5E4D] uppercase font-bold tracking-wider">fx_rates_registry.json</h4>
                        <span className="text-[10px] text-[#72847B] block font-sans">Full cache system payload & fallback tables.</span>
                      </div>
                      <button
                        onClick={() => {
                          const ratesPayload = JSON.stringify({
                            registry: {
                              provider: 'Open Exchange Rates (Free Tier API)',
                              base_rate_currency: 'USD',
                              sync_status: lastUpdated,
                              active_exchange_rates: Object.keys(rates).length > 0 ? rates : FALLBACK_RATES,
                              supported_profiles: SUPPORTED_CURRENCIES
                            }
                          }, null, 2);
                          navigator.clipboard.writeText(ratesPayload);
                          setCopiedRegistry(true);
                          setTimeout(() => setCopiedRegistry(false), 2000);
                        }}
                        className="p-1.5 bg-[#F3F2EC] hover:bg-[#3F5E4D]/10 border border-[#3F5E4D]/15 text-[#3F5E4D] transition-all flex items-center space-x-1.5 text-[9px] font-mono font-bold cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copiedRegistry ? 'COPIED ALL!' : 'COPY ALL'}</span>
                      </button>
                    </div>

                    <pre className="bg-[#1C2521] text-[#81A1C1] text-[10px] p-4 font-mono overflow-y-auto rounded-none border border-[#3F5E4D]/25 select-all max-h-[380px] scrollbar-thin leading-relaxed">
                      {JSON.stringify({
                        registry: {
                          provider: 'Open Exchange Rates (Free Tier API)',
                          base_rate_currency: 'USD',
                          sync_status: lastUpdated,
                          active_exchange_rates: Object.keys(rates).length > 0 ? rates : FALLBACK_RATES,
                          supported_profiles: SUPPORTED_CURRENCIES
                        }
                      }, null, 2)}
                    </pre>
                  </div>

                  <p className="text-[10px] text-[#72847B] leading-relaxed italic pt-4 mt-4 border-t border-[#3F5E4D]/5 font-sans">
                    💡 This schema represents live rates mapped to Interbank specifications. It is loaded automatically on mount to power Blackstone's offline-first execution mode.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
