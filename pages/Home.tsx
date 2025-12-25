
import React, { useState, useEffect } from 'react';
import { Article } from '../types.ts';
import { MOCK_ARTICLES } from '../services/mockData.ts';
import { getDailyReflection } from '../services/geminiService.ts';
import ArticleCard from '../components/ArticleCard.tsx';

const Home: React.FC = () => {
  const [reflection, setReflection] = useState<string>('Loading spiritual nourishment...');
  const featuredArticle = MOCK_ARTICLES[0];
  const recentArticles = MOCK_ARTICLES.slice(1, 3);

  useEffect(() => {
    const fetchReflection = async () => {
      const text = await getDailyReflection();
      setReflection(text || '');
    };
    fetchReflection();
  }, []);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Hero / Daily Reflection */}
      <section className="relative overflow-hidden bg-brand-900 rounded-[2.5rem] p-8 md:p-16 text-white peace-glow">
        <div className="relative z-10 max-w-2xl">
          <span className="text-brand-200/80 text-sm font-medium uppercase tracking-[0.2em] mb-4 block">Daily Grace</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
            Nurturing your spirit with <span className="italic">peace and truth.</span>
          </h2>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10 mb-8">
            <p className="text-lg text-brand-50 italic font-serif leading-relaxed">
              "{reflection}"
            </p>
          </div>
          <button className="bg-brand-500 hover:bg-brand-400 text-white font-bold px-8 py-3 rounded-full transition-all duration-300 shadow-lg shadow-brand-900/20 transform hover:-translate-y-1">
            Read Today's Devotional
          </button>
        </div>
        
        {/* Abstract organic shapes for background */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full scale-150">
            <path fill="#FFFFFF" d="M45.7,-78.3C58.9,-71.5,69.1,-58.5,76.5,-44.6C83.9,-30.7,88.4,-15.3,86.6,-0.9C84.8,13.4,76.6,26.8,67.6,38.2C58.6,49.6,48.7,59.1,37.3,66.1C25.9,73.1,12.9,77.7,-1.5,80.3C-15.9,82.9,-31.8,83.5,-45.5,77.7C-59.2,71.9,-70.7,59.7,-77.8,45.8C-84.8,31.8,-87.3,15.9,-86.6,0.4C-85.9,-15.1,-82,-30.2,-74.1,-43C-66.2,-55.8,-54.2,-66.3,-41.2,-73.2C-28.1,-80.1,-14.1,-83.4,0.4,-84C14.8,-84.6,29.7,-82.5,45.7,-78.3Z" transform="translate(100 100)" />
          </svg>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-serif font-bold text-stone-800">Spiritual Wisdom</h2>
          <a href="#/library" className="text-brand-800 hover:text-brand-700 text-sm font-semibold flex items-center group">
            Explore All <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_ARTICLES.map((article) => (
            <ArticleCard 
              key={article.id} 
              article={article} 
              onClick={() => window.location.hash = `#/article/${article.id}`} 
            />
          ))}
        </div>
      </section>

      {/* Quick Action Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-stone-800 rounded-[2rem] p-8 text-white flex flex-col justify-between group overflow-hidden relative border border-stone-700">
          <div className="relative z-10">
            <h3 className="text-2xl font-serif font-bold mb-3">Private Prayer Room</h3>
            <p className="text-stone-400 mb-6 max-w-xs">Submit your confidential prayer requests to our ministry team.</p>
            <button 
              onClick={() => window.location.hash = '#/connect'}
              className="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-full border border-white/20 transition-all font-medium inline-flex items-center"
            >
              Reach Out
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L18 12M18 12L12 6M18 12L12 18" />
              </svg>
            </button>
          </div>
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 bg-brand-500/10 rounded-full blur-3xl group-hover:bg-brand-500/20 transition-colors"></div>
        </div>

        <div className="bg-brand-900 rounded-[2rem] p-8 text-white flex flex-col justify-between group overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="text-2xl font-serif font-bold mb-3">Support the Mission</h3>
            <p className="text-brand-100/60 mb-6 max-w-xs">Join us in spreading hope and truth through your generous donations.</p>
            <button 
              onClick={() => window.location.hash = '#/donate'}
              className="bg-brand-500 hover:bg-brand-400 text-white px-6 py-2 rounded-full transition-all font-bold inline-flex items-center"
            >
              Give Now
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
              </svg>
            </button>
          </div>
          <div className="absolute bottom-0 right-0 -mb-4 -mr-4 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;
