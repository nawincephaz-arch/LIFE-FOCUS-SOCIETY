
import React, { useState } from 'react';
import { getSpiritualGuidance } from '../services/geminiService';

const Connect: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'prayer' | 'qa'>('prayer');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    
    // Simulate API call to backend
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (activeTab === 'qa') {
      const guidance = await getSpiritualGuidance(content);
      setAiResponse(guidance);
    }

    setIsSubmitting(false);
    setShowSuccess(true);
    setContent('');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-serif font-bold text-stone-800 tracking-tight">Confidential Outreach</h1>
        <p className="text-stone-500 max-w-md mx-auto leading-relaxed">
          Your thoughts and requests are sacred. Only our authorized ministry team will view your messages.
        </p>
      </div>

      <div className="bg-white rounded-[2.5rem] p-2 flex shadow-sm border border-stone-100 mb-8">
        <button
          onClick={() => { setActiveTab('prayer'); setAiResponse(null); setShowSuccess(false); }}
          className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold transition-all duration-300 ${
            activeTab === 'prayer' ? 'bg-brand-900 text-white shadow-md' : 'text-stone-400 hover:text-stone-600'
          }`}
        >
          Prayer Request
        </button>
        <button
          onClick={() => { setActiveTab('qa'); setAiResponse(null); setShowSuccess(false); }}
          className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold transition-all duration-300 ${
            activeTab === 'qa' ? 'bg-brand-900 text-white shadow-md' : 'text-stone-400 hover:text-stone-600'
          }`}
        >
          Confidential Q&A
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-stone-200/50 border border-stone-100 relative overflow-hidden">
        {showSuccess ? (
          <div className="text-center space-y-6 py-8">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </div>
            <h2 className="text-2xl font-serif font-bold text-stone-800">Message Received</h2>
            <p className="text-stone-500 leading-relaxed">
              {activeTab === 'prayer' 
                ? "Your prayer request has been shared with our prayer circle. We stand in faith with you."
                : "Your question has been received. Our leadership team will review it prayerfully and respond."}
            </p>

            {aiResponse && (
              <div className="mt-8 p-6 bg-stone-50 rounded-3xl border border-stone-100 text-left">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-800 mb-3 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 mr-2">
                    <path fillRule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813a3.75 3.75 0 0 0 2.576-2.576l.813-2.846A.75.75 0 0 1 9 4.5ZM19.351 12a.75.75 0 0 1 .649.342l1.323 2.116a1.875 1.875 0 0 1 0 1.984l-1.323 2.116a.75.75 0 0 1-1.298 0l-1.323-2.116a1.875 1.875 0 0 1 0-1.984l1.323-2.116A.75.75 0 0 1 19.351 12ZM15.75 1.5a.75.75 0 0 1 .649.342l1.323 2.116a1.875 1.875 0 0 1 0 1.984l-1.323 2.116a.75.75 0 0 1-1.298 0l-1.323-2.116a1.875 1.875 0 0 1 0-1.984l1.323-2.116A.75.75 0 0 1 15.75 1.5Z" clipRule="evenodd" />
                  </svg>
                  Immediate Reflection
                </h4>
                <p className="text-stone-700 italic leading-relaxed">"{aiResponse}"</p>
              </div>
            )}

            <button 
              onClick={() => { setShowSuccess(false); setAiResponse(null); }}
              className="text-stone-400 hover:text-brand-800 text-sm font-semibold transition-colors"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="text-stone-800 font-bold ml-1">
                {activeTab === 'prayer' ? "What's on your heart?" : "Your Confidential Question"}
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={activeTab === 'prayer' ? "Type your prayer request here..." : "What is on your mind?"}
                className="w-full min-h-[180px] p-6 bg-stone-50 border border-stone-100 rounded-3xl focus:ring-2 focus:ring-brand-200 focus:border-brand-300 outline-none transition-all resize-none text-stone-800 placeholder:text-stone-300"
                required
              />
            </div>
            
            <div className="flex items-center space-x-2 text-stone-400 text-sm italic ml-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
              <span>Encrypted & Confidential. Visible only to admins.</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-full font-bold text-lg shadow-lg shadow-brand-900/10 transition-all duration-300 flex items-center justify-center space-x-2 ${
                isSubmitting ? 'bg-stone-200 text-stone-400 cursor-not-allowed' : 'bg-brand-900 text-white hover:bg-brand-800 active:scale-95'
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-stone-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <span>Submit to Leadership</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L18 12M18 12L12 6M18 12L12 18" />
                  </svg>
                </>
              )}
            </button>
          </form>
        )}
      </div>

      <div className="bg-brand-50 rounded-3xl p-6 text-brand-900/70 text-sm leading-relaxed border border-brand-100 italic">
        "Come to me, all you who are weary and burdened, and I will give you rest." — Matthew 11:28
      </div>
    </div>
  );
};

export default Connect;
