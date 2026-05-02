import React from 'react';

export function Logo({ className = "h-8", showText = true }: { className?: string, showText?: boolean }) {
  // Determine text sizes based on the height class
  let titleClass = "text-2xl";
  let subtitleClass = "text-2.4";
  
  if (className.includes("h-10")) {
    titleClass = "text-3xl";
    subtitleClass = "text-xs";
  } else if (className.includes("h-12")) {
    titleClass = "text-4xl";
    subtitleClass = "text-sm";
  } else if (className.includes("h-24")) {
    titleClass = "text-7xl";
    subtitleClass = "text-xl";
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 120 100" className="h-full w-auto text-primary" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="12" />
        <circle cx="40" cy="70" r="20" />
        <circle cx="90" cy="35" r="22" />
        <circle cx="70" cy="75" r="14" />
        
        <line x1="30" y1="30" x2="40" y2="70" stroke="currentColor" strokeWidth="12" />
        <line x1="90" y1="35" x2="70" y2="75" stroke="currentColor" strokeWidth="14" />
        <line x1="40" y1="70" x2="70" y2="75" stroke="currentColor" strokeWidth="16" />
      </svg>
      {showText && (
        <div className="flex flex-col justify-center">
          <span className={`font-bold tracking-tight leading-none text-foreground ${titleClass}`}>
            ukaria
          </span>
          <span className={`font-medium tracking-wide text-foreground/80 leading-none mt-1 ${subtitleClass}`}>
            AI Insights, Human Expertise
          </span>
        </div>
      )}
    </div>
  );
}
