
import React from 'react';
import { MOCK_USER } from '../services/mockData';

const Profile: React.FC = () => {
  const sections = [
    { title: 'My Donations', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
    ), count: 2 },
    { title: 'Saved Content', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
      </svg>
    ), count: 5 },
    { title: 'Privacy Settings', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6.203c-.09.612-.137 1.24-.137 1.876 0 5.242 3.483 9.673 8.25 11.238 4.767-1.565 8.25-5.996 8.25-11.238 0-.636-.047-1.264-.137-1.876a11.959 11.959 0 0 1-8.163-3.483Z" />
      </svg>
    )},
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-6">
        <div className="relative inline-block group">
          <div className="w-32 h-32 rounded-[2.5rem] bg-brand-50 flex items-center justify-center border-4 border-white shadow-xl shadow-brand-900/10 overflow-hidden">
            <img src={MOCK_USER.avatar} alt={MOCK_USER.name} className="w-full h-full object-cover" />
          </div>
          <button className="absolute bottom-0 right-0 bg-stone-900 text-white p-2.5 rounded-2xl shadow-lg border-2 border-white hover:bg-stone-800 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15a2.25 2.25 0 0 0 2.25-2.25V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
            </svg>
          </button>
        </div>
        <div>
          <h2 className="text-3xl font-serif font-bold text-stone-800">{MOCK_USER.name}</h2>
          <p className="text-stone-400 font-medium">{MOCK_USER.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {sections.map((section, idx) => (
          <button
            key={idx}
            className="w-full bg-white p-6 rounded-[2rem] border border-stone-100 shadow-sm hover:shadow-md hover:border-brand-100 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center text-stone-400 group-hover:bg-brand-50 group-hover:text-brand-800 transition-colors">
                {section.icon}
              </div>
              <span className="font-bold text-stone-700">{section.title}</span>
            </div>
            {section.count !== undefined ? (
              <span className="bg-stone-100 text-stone-500 font-bold px-3 py-1 rounded-full text-xs">
                {section.count}
              </span>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-stone-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            )}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <button className="w-full py-4 bg-white text-rose-600 border border-stone-100 font-bold rounded-[2rem] transition-all hover:bg-rose-50 flex items-center justify-center space-x-2">
          <span>Logout Session</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
          </svg>
        </button>
        <p className="text-center text-[10px] text-stone-400 uppercase tracking-widest font-bold">
          Version 1.0.0 (Build 240) • Life Focus Society © 2024
        </p>
      </div>
    </div>
  );
};

export default Profile;
