
import React, { useState } from 'react';

const Donate: React.FC = () => {
  const [amount, setAmount] = useState<string>('');
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [purpose, setPurpose] = useState('General Fund');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const presets = [10, 50, 100, 500];

  const handlePresetClick = (val: number) => {
    setSelectedPreset(val);
    setAmount(val.toString());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;
    
    setIsProcessing(true);
    // Mock payment delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-8 peace-glow">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-12 h-12">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
          </svg>
        </div>
        <h2 className="text-4xl font-serif font-bold text-stone-800 mb-4">God Bless Your Generosity</h2>
        <p className="text-stone-500 mb-10 text-lg leading-relaxed">
          Your donation of <span className="text-stone-900 font-bold">${amount}</span> for the {purpose} has been received. Your support helps us touch more lives.
        </p>
        <button 
          onClick={() => { setSuccess(false); setAmount(''); setSelectedPreset(null); }}
          className="bg-brand-900 text-white px-10 py-4 rounded-full font-bold shadow-xl shadow-brand-900/20 transition-all hover:scale-105 active:scale-95"
        >
          Back to Fellowship
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-serif font-bold text-stone-800 tracking-tight">Sow a Seed of Hope</h1>
        <p className="text-stone-500 max-w-lg mx-auto leading-relaxed">
          Every contribution, large or small, enables us to continue our mission of spiritual growth and community support.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-stone-200/50 border border-stone-100 space-y-10">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-stone-800 text-center">Select Amount</h3>
            <div className="grid grid-cols-4 gap-3">
              {presets.map((val) => (
                <button
                  key={val}
                  onClick={() => handlePresetClick(val)}
                  className={`py-3 rounded-2xl font-bold transition-all duration-300 border ${
                    selectedPreset === val 
                      ? 'bg-brand-900 text-white border-brand-900 shadow-lg shadow-brand-900/20' 
                      : 'bg-stone-50 text-stone-600 border-stone-100 hover:border-brand-200'
                  }`}
                >
                  ${val}
                </button>
              ))}
            </div>
            
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-xl font-bold text-stone-400">$</span>
              <input
                type="number"
                placeholder="Custom Amount"
                value={amount}
                onChange={(e) => { setAmount(e.target.value); setSelectedPreset(null); }}
                className="w-full py-5 pl-12 pr-6 bg-stone-50 border border-stone-100 rounded-[1.5rem] text-2xl font-bold text-stone-800 focus:ring-2 focus:ring-brand-200 outline-none transition-all placeholder:text-stone-200"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-stone-400">Designate Contribution</h3>
            <div className="flex flex-wrap gap-2">
              {['General Fund', 'Youth Ministry', 'Building Fund', 'Outreach'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => setPurpose(opt)}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                    purpose === opt 
                      ? 'bg-brand-800 text-white' 
                      : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!amount || isProcessing}
            className={`w-full py-5 rounded-full font-bold text-xl transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg ${
              !amount || isProcessing 
                ? 'bg-stone-100 text-stone-300 cursor-not-allowed' 
                : 'bg-brand-600 text-white hover:bg-brand-500 shadow-brand-600/20'
            }`}
          >
            {isProcessing ? (
              <>
                <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <span>Secure Donation</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
              </>
            )}
          </button>
          
          <div className="flex items-center justify-center space-x-4 opacity-30 grayscale pointer-events-none">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Secured by</span>
            <div className="flex space-x-2">
              <div className="w-10 h-6 bg-brand-900 rounded"></div>
              <div className="w-10 h-6 bg-brand-900 rounded"></div>
              <div className="w-10 h-6 bg-brand-900 rounded"></div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-brand-900 rounded-[2rem] p-10 text-white shadow-2xl shadow-brand-900/30">
            <h3 className="text-2xl font-serif font-bold mb-4 italic">Our Financial Promise</h3>
            <p className="text-brand-100/70 leading-relaxed mb-8">
              Transparency and integrity are the cornerstones of Life Focus Society. 100% of your gift is used to fund local outreach programs and spiritual education materials.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold">Tax Deductible</h4>
                  <p className="text-xs text-brand-100/50">Receipts generated automatically</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold">Secure Recurring</h4>
                  <p className="text-xs text-brand-100/50">Cancel or modify at any time</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 border-2 border-dashed border-stone-200 rounded-[2rem]">
            <h4 className="font-serif font-bold text-stone-800 mb-2 italic">Looking for other ways to help?</h4>
            <p className="text-stone-500 text-sm leading-relaxed mb-4">
              Volunteers are always welcome! Whether you have skills in media, hospitality, or teaching, there is a place for you.
            </p>
            <button className="text-brand-900 font-bold text-sm hover:underline">Apply to Volunteer →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;
