import React from 'react';

interface CompareBarProps {
  selectedCount: number;
  onClear: () => void;
  onCompare: () => void;
}

export const CompareBar: React.FC<CompareBarProps> = ({ selectedCount, onClear, onCompare }) => {
  if (selectedCount === 0) return null;

  return (
    <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] bg-surface-container-highest dark:bg-inverse-surface border border-outline-variant dark:border-outline px-6 py-4 rounded-full shadow-xl flex items-center gap-6 transition-all duration-300 transform ${selectedCount > 0 ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'}`} id="compare-bar">
      <div className="flex items-center gap-2">
        <div className="bg-primary text-on-primary w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
          {selectedCount}
        </div>
        <span className="text-[16px] font-semibold text-on-surface dark:text-inverse-on-surface">Events Selected</span>
      </div>
      <div className="h-6 w-px bg-outline-variant"></div>
      <div className="flex items-center gap-3">
        <button onClick={onClear} className="text-on-surface-variant hover:text-error transition-colors text-[14px] font-semibold">Clear All</button>
        <button onClick={onCompare} className="bg-primary text-on-primary px-6 py-2 rounded-full text-[16px] font-bold hover:bg-primary-container hover:text-on-primary-container transition-all shadow-md">
          Compare Now
        </button>
      </div>
    </div>
  );
};
