import { CalendarCheck, HeartHandshake, Home, ShoppingBag, Stethoscope } from 'lucide-react';
import { NavSection } from '../types/pawpal';

interface TopBarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenBooking: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string; mobileLabel: string }[] = [
  { id: 'hub', label: 'Care Hub', mobileLabel: 'Hub' },
  { id: 'services', label: 'Vets & Grooming', mobileLabel: 'Clinics' },
  { id: 'shop', label: 'Pet Shop', mobileLabel: 'Shop' },
  { id: 'adopt', label: 'Adopt', mobileLabel: 'Adopt' },
  { id: 'appointments', label: 'Appointments', mobileLabel: 'Visits' },
];

export function TopBar({ activeSection, onNavigate, onOpenBooking }: TopBarProps) {
  const renderMobileIcon = (id: NavSection, active: boolean) => {
    const cls = `w-5 h-5 ${active ? 'text-teal-700' : 'text-slate-500'}`;
    switch (id) {
      case 'hub':
        return <Home className={cls} aria-hidden="true" />;
      case 'services':
        return <Stethoscope className={cls} aria-hidden="true" />;
      case 'shop':
        return <ShoppingBag className={cls} aria-hidden="true" />;
      case 'adopt':
        return <HeartHandshake className={cls} aria-hidden="true" />;
      case 'appointments':
        return <CalendarCheck className={cls} aria-hidden="true" />;
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('hub')}
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-700 rounded"
          >
            PawPal
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-700 ${
                    isActive
                      ? 'text-teal-800'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-700"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 active:scale-[0.99] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-700"
            >
              Book Visit
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom tab navigation (<= 64px height) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 cursor-pointer ${
                isActive ? 'text-teal-800 font-semibold' : 'text-slate-500 font-medium'
              }`}
            >
              {renderMobileIcon(item.id, isActive)}
              <span className="text-[11px] leading-tight whitespace-nowrap truncate max-w-full">
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
