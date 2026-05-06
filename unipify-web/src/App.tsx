import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { EventCard } from './components/EventCard';
import { CompareBar } from './components/CompareBar';
import { AuthModal } from './components/AuthModal';
import type { EventData } from './types';
import { fetchEventsWithApifyAndGroq } from './api';
import { supabase } from './lib/supabase';
import type { User } from '@supabase/supabase-js';
import './index.css';

const initialEvents: EventData[] = [
  {
    id: '1',
    title: 'Global AI Summit 2024',
    date: 'Oct 24 • 10:00 AM IST',
    location: 'BIEC, Bengaluru',
    description: 'Join industry leaders for a comprehensive exploration of artificial intelligence applications in modern enterprise architecture.',
    source: 'Luma',
    category: ['Tech', 'AI/ML'],
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop',
    isBookmarked: false,
    link: '#'
  },
  {
    id: '2',
    title: 'Frontend Dev Meetup',
    date: 'Nov 05 • 6:00 PM IST',
    location: 'WeWork Galaxy, Bengaluru',
    description: 'A casual networking event and technical deep-dive into the latest React frameworks and state management tools.',
    source: 'Eventbrite',
    category: ['Tech', 'Networking'],
    imageUrl: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&auto=format&fit=crop',
    isBookmarked: false,
    link: '#'
  }
];

function App() {
  const [events, setEvents] = useState<EventData[]>(initialEvents);
  const [selectedEventIds, setSelectedEventIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        setIsAuthModalOpen(false);
        fetchBookmarks(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        setIsAuthModalOpen(false);
        fetchBookmarks(session.user.id);
      } else {
        // clear bookmarks locally
        setEvents(prev => prev.map(e => ({ ...e, isBookmarked: false })));
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchBookmarks = async (userId: string) => {
    const { data } = await supabase.from('bookmarks').select('event_id').eq('user_id', userId);
    if (data) {
      const bookmarkedIds = new Set(data.map((b: any) => b.event_id));
      setEvents(prev => prev.map(e => ({ ...e, isBookmarked: bookmarkedIds.has(e.id) })));
    }
  };

  const handleToggleCompare = (id: string) => {
    setSelectedEventIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleToggleBookmark = async (event: EventData) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    const isCurrentlyBookmarked = event.isBookmarked;

    // Optimistic UI update
    setEvents(events.map(ev => 
      ev.id === event.id ? { ...ev, isBookmarked: !ev.isBookmarked } : ev
    ));

    if (isCurrentlyBookmarked) {
      // Remove bookmark
      await supabase.from('bookmarks').delete().match({ user_id: user.id, event_id: event.id });
    } else {
      // Upsert the event first so the foreign key doesn't fail
      await supabase.from('events').upsert({
        id: event.id.length === 36 ? event.id : undefined, // If it's a real uuid
        title: event.title,
        event_date: event.date,
        location: event.location,
        description: event.description,
        source: event.source,
        image_url: event.imageUrl,
        link: event.link
      }, { onConflict: 'title' }); // We can't guarantee 'id' format from Groq currently

      // Actually, Groq generates a string. We might need a real UUID.
      // Let's assume we fetch the event or create it.
      // For simplicity in this demo, let's just use title to match or let DB generate id.
      // A better way is inserting without ID and getting it back, then booking it.
      
      const { data: dbEvent } = await supabase.from('events').upsert({
        title: event.title,
        event_date: event.date,
        location: event.location,
        description: event.description,
        source: event.source,
        image_url: event.imageUrl,
        link: event.link
      }, { onConflict: 'id' }).select('id').single();

      if (dbEvent) {
        await supabase.from('bookmarks').insert({ user_id: user.id, event_id: dbEvent.id });
        // Also update local event id if it changed to the DB UUID
        setEvents(events.map(ev => 
          ev.id === event.id ? { ...ev, id: dbEvent.id, isBookmarked: true } : ev
        ));
      }
    }
  };

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      // 1. Save user interest if logged in
      if (user) {
        // Find or create interest
        const { data: interest } = await supabase.from('interests').upsert({ name: query }, { onConflict: 'name' }).select('id').single();
        if (interest) {
          await supabase.from('user_interests').upsert({ user_id: user.id, interest_id: interest.id });
        }
      }

      const newEvents = await fetchEventsWithApifyAndGroq(query);
      if (newEvents && newEvents.length > 0) {
        // Give each a unique id if not present, and map format
        const validatedEvents = newEvents.map((ev, idx) => ({
          ...ev,
          id: ev.id || `fetched-${idx}-${Date.now()}`,
          isBookmarked: false,
          category: Array.isArray(ev.category) ? ev.category : ['Event'],
          source: ['Luma', 'Eventbrite', 'Commudle'].includes(ev.source) ? ev.source : 'Luma'
        }));
        
        // If user is logged in, check which of these are bookmarked
        if (user) {
          const titles = validatedEvents.map(e => e.title);
          const { data: dbEvents } = await supabase.from('events').select('id, title').in('title', titles);
          if (dbEvents && dbEvents.length > 0) {
            const dbEventIds = dbEvents.map((e: any) => e.id);
            const { data: userBookmarks } = await supabase.from('bookmarks').select('event_id').eq('user_id', user.id).in('event_id', dbEventIds);
            const bookmarkedIds = new Set((userBookmarks || []).map((b: any) => b.event_id));
            
            validatedEvents.forEach(ev => {
              const matchedDbEvent = dbEvents.find((de: any) => de.title === ev.title);
              if (matchedDbEvent) {
                ev.id = matchedDbEvent.id; // Sync ID
                ev.isBookmarked = bookmarkedIds.has(matchedDbEvent.id);
              }
            });
          }
        }
        setEvents(validatedEvents as EventData[]);
      } else {
        setEvents([]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header onOpenAuth={() => setIsAuthModalOpen(true)} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      
      <div className="flex-1 w-full max-w-container-max mx-auto px-gutter py-10 flex flex-col md:flex-row gap-6 relative items-start">
        <Sidebar onSearch={handleSearch} isLoading={isLoading} />
        
        <main className="flex-1 flex flex-col w-full min-w-0">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h1 className="text-[24px] font-semibold text-on-surface">
              {hasSearched ? 'Search Results' : 'Upcoming Events'}
            </h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-1.5 hover:border-primary transition-colors">
                <span className="material-symbols-outlined text-on-surface-variant text-[18px]">sort</span>
                <select className="bg-transparent border-none text-[14px] text-on-surface focus:ring-0 p-0 pr-6 cursor-pointer">
                  <option>Soonest</option>
                  <option>Popularity</option>
                </select>
              </div>
              <div className="flex items-center border border-outline-variant rounded-lg overflow-hidden bg-surface-container-lowest">
                <button className="p-1.5 bg-surface-container-high text-primary flex items-center justify-center transition-colors" title="List View">
                  <span className="material-symbols-outlined text-[20px]">view_list</span>
                </button>
                <button className="p-1.5 text-on-surface-variant hover:bg-surface-container-low flex items-center justify-center transition-colors" title="Calendar View">
                  <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                </button>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
              <p className="mt-4 text-on-surface-variant">Using Groq to parse your query and Apify to fetch events...</p>
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-20 bg-surface-container-high rounded-xl border border-outline-variant">
              <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">search_off</span>
              <h2 className="text-xl font-semibold text-on-surface">No events found</h2>
              <p className="text-on-surface-variant mt-2">Try a different search term or broader criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 @container">
              {events.map(event => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  isCompared={selectedEventIds.has(event.id)}
                  onToggleCompare={handleToggleCompare}
                  onToggleBookmark={() => handleToggleBookmark(event)}
                />
              ))}
            </div>
          )}
        </main>
        
        <CompareBar 
          selectedCount={selectedEventIds.size} 
          onClear={() => setSelectedEventIds(new Set())}
          onCompare={() => alert(`Comparing events: ${Array.from(selectedEventIds).join(', ')}`)}
        />
      </div>
    </>
  );
}

export default App;
