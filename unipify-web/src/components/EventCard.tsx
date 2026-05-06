import React from 'react';
import type { EventData } from '../types';

interface EventCardProps {
  event: EventData;
  onToggleCompare: (id: string) => void;
  isCompared: boolean;
  onToggleBookmark: (id: string) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onToggleCompare, isCompared, onToggleBookmark }) => {
  return (
    <article className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:shadow-md hover:border-primary transition-all duration-300 flex flex-col group">
      <div className="aspect-video w-full bg-surface-container-high relative overflow-hidden">
        <img 
          alt={event.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src={event.imageUrl} 
        />
        <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface font-label-caps text-[12px] uppercase font-semibold px-2 py-1 rounded shadow-sm border border-outline-variant/30">
          {event.source}
        </div>
      </div>
      <div className="p-sm flex flex-col flex-1 p-3">
        <div className="flex justify-between items-start mb-1 items-center">
          <label className="flex items-center gap-1 cursor-pointer group/compare mr-2">
            <input 
              type="checkbox" 
              checked={isCompared}
              onChange={() => onToggleCompare(event.id)}
              className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 bg-surface-container-lowest cursor-pointer" 
            />
            <span className="text-[12px] font-semibold uppercase tracking-wider text-on-surface-variant group-hover/compare:text-primary transition-colors">Compare</span>
          </label>
          <span className="text-primary font-bold text-sm">{event.date}</span>
          <button onClick={() => onToggleBookmark(event.id)} className="text-outline hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: event.isBookmarked ? "'FILL' 1" : "'FILL' 0" }}>
              {event.isBookmarked ? 'bookmark' : 'bookmark_border'}
            </span>
          </button>
        </div>
        <a href={event.link} target="_blank" rel="noreferrer" className="block mt-2">
          <h3 className="text-[18px] font-semibold text-on-surface line-clamp-1 mb-1 group-hover:text-primary transition-colors">{event.title}</h3>
        </a>
        <div className="flex items-center gap-1 text-on-surface-variant text-[14px] mb-2">
          <span className="material-symbols-outlined text-[16px]">location_on</span>
          <span className="line-clamp-1">{event.location}</span>
        </div>
        <p className="text-[14px] text-on-surface-variant line-clamp-2 mb-4 flex-1">{event.description}</p>
        <div className="mt-auto flex flex-wrap gap-1">
          {event.category.map((cat, idx) => (
            <span key={idx} className="bg-surface-container-low text-on-secondary-fixed-variant text-[12px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full border border-outline-variant/50">
              {cat}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
