import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { User } from '@supabase/supabase-js';

interface HeaderProps {
  onOpenAuth: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAuth }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <header className="bg-surface-container-lowest dark:bg-background shadow-sm docked full-width top-0 z-50 sticky">
      <div className="flex justify-between items-center px-gutter w-full max-w-container-max mx-auto h-16 px-6">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[28px]">hub</span>
          <span className="text-[24px] font-semibold tracking-tight text-primary dark:text-primary-fixed-dim">Unify Events</span>
        </div>
        
        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex h-full items-center gap-6">
          <a className="h-full flex items-center text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-[16px]" href="#">Discover</a>
          <a className="h-full flex items-center text-primary dark:text-primary-fixed-dim border-b-2 border-primary dark:border-primary-fixed-dim pb-1 text-[16px]" href="#">Feed</a>
          <a className="h-full flex items-center text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors text-[16px]" href="#">Dashboard</a>
        </nav>
        
        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-1">
            <button className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors flex items-center justify-center">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors flex items-center justify-center">
              <span className="material-symbols-outlined">bookmark</span>
            </button>
          </div>
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-sm font-semibold text-on-surface">{user.user_metadata?.full_name || user.email}</span>
              </div>
              <button onClick={handleSignOut} className="text-[14px] font-semibold text-error hover:text-error-container transition-colors">
                Sign Out
              </button>
            </div>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="text-[16px] font-semibold bg-primary text-on-primary px-4 py-2 rounded-lg hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm"
            >
              Sign In
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-on-surface-variant">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
};
