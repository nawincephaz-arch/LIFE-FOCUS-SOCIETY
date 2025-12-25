
import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onClick: () => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-stone-200/50 transition-all duration-500 cursor-pointer border border-stone-100 flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest text-brand-900 px-3 py-1 rounded-full shadow-sm">
            {article.category}
          </span>
        </div>
        {article.type === 'video' && (
          <div className="absolute inset-0 flex items-center justify-center bg-stone-900/10 group-hover:bg-stone-900/20 transition-colors">
            <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6 text-brand-900 ml-1">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-serif font-bold text-stone-800 mb-2 group-hover:text-brand-800 transition-colors">
          {article.title}
        </h3>
        <p className="text-stone-500 text-sm line-clamp-2 mb-4 flex-1">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-stone-50">
          <span className="text-xs text-stone-400 font-medium">{article.author}</span>
          <span className="text-xs text-stone-400">{article.date}</span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
