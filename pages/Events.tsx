
import React from 'react';
import { MOCK_EVENTS } from '../services/mockData';

const Events: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2">
        <h1 className="text-4xl font-serif font-bold text-stone-800 tracking-tight">Gatherings & Events</h1>
        <p className="text-stone-500">Fellowship and growth opportunities for the coming months.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {MOCK_EVENTS.map((event) => (
          <div key={event.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl hover:shadow-stone-200/50 transition-all duration-500 border border-stone-100">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={event.imageUrl} 
                alt={event.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="bg-brand-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-3">
                  Upcoming
                </div>
                <h3 className="text-2xl font-serif font-bold">{event.title}</h3>
              </div>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex flex-col space-y-4">
                <div className="flex items-center space-x-3 text-stone-600">
                  <div className="w-10 h-10 rounded-2xl bg-stone-50 flex items-center justify-center text-brand-800 shadow-sm border border-stone-100">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75" />
                    </svg>
                  </div>
                  <span className="font-medium">{event.date}</span>
                </div>
                <div className="flex items-center space-x-3 text-stone-600">
                  <div className="w-10 h-10 rounded-2xl bg-stone-50 flex items-center justify-center text-brand-800 shadow-sm border border-stone-100">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                    </svg>
                  </div>
                  <span className="font-medium">{event.location}</span>
                </div>
              </div>
              <p className="text-stone-500 leading-relaxed italic border-l-2 border-brand-100 pl-4">
                {event.description}
              </p>
              <button className="w-full py-4 bg-stone-50 hover:bg-brand-50 text-stone-800 hover:text-brand-900 border border-stone-100 font-bold rounded-2xl transition-all flex items-center justify-center space-x-2">
                <span>Register Interest</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-stone-100 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
        <div className="relative z-10 space-y-4 text-center md:text-left">
          <h3 className="text-2xl font-serif font-bold text-stone-800">Never miss a gathering</h3>
          <p className="text-stone-500 max-w-sm">Sync our calendar to your personal device and receive reminders for upcoming events.</p>
          <button className="bg-stone-900 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-stone-900/10 hover:bg-stone-800 transition-all">
            Sync Calendar
          </button>
        </div>
        <div className="relative z-10 w-full md:w-auto">
          <div className="bg-stone-50 p-6 rounded-3xl border border-stone-100 space-y-4">
             <div className="flex items-center space-x-4">
               <div className="w-3 h-3 rounded-full bg-brand-500"></div>
               <span className="text-sm font-bold text-stone-700">Weekly Services</span>
             </div>
             <div className="flex items-center space-x-4">
               <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
               <span className="text-sm font-bold text-stone-700">Community Outreach</span>
             </div>
             <div className="flex items-center space-x-4">
               <div className="w-3 h-3 rounded-full bg-blue-500"></div>
               <span className="text-sm font-bold text-stone-700">Educational Seminars</span>
             </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 -mb-20 -mr-20 w-80 h-80 bg-stone-50 rounded-full blur-3xl opacity-50"></div>
      </div>
    </div>
  );
};

export default Events;
