import { useMemo, useState } from 'react';
import { Bookmark, MapPin, Phone, Search, Star } from 'lucide-react';
import { KARACHI_NEIGHBOURHOODS } from '../data/karachiData';
import { ServiceProvider } from '../types/pawpal';
import { SmartImage } from './SmartImage';

interface ServicesDirectoryViewProps {
  providers: ServiceProvider[];
  savedProviderIds: string[];
  onToggleSaveProvider: (providerId: string) => void;
  onBookProvider: (provider: ServiceProvider) => void;
  initialFilter?: 'all' | 'vet' | 'grooming' | 'saved';
}

export function ServicesDirectoryView({
  providers,
  savedProviderIds,
  onToggleSaveProvider,
  onBookProvider,
  initialFilter = 'all',
}: ServicesDirectoryViewProps) {
  const [typeFilter, setTypeFilter] = useState<'all' | 'vet' | 'grooming' | 'saved'>(
    initialFilter
  );
  const [neighbourhood, setNeighbourhood] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProviders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return providers.filter((p) => {
      if (typeFilter === 'vet' && p.type !== 'vet') return false;
      if (typeFilter === 'grooming' && p.type !== 'grooming') return false;
      if (typeFilter === 'saved' && !savedProviderIds.includes(p.id)) return false;
      if (neighbourhood !== 'All' && p.neighbourhood !== neighbourhood) return false;
      if (q) {
        const haystack = `${p.name} ${p.leadSpecialist} ${p.neighbourhood} ${p.specialties.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [providers, typeFilter, neighbourhood, searchQuery, savedProviderIds]);

  return (
    <div className="space-y-8">
      {/* Page Header & Controls */}
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-teal-800 mb-2">
          Karachi Verified Directory · Veterinary Doctors &amp; Grooming Studios
        </p>
        <h1
          className="font-display text-3xl font-bold text-slate-900 tracking-tight"
          style={{ textWrap: 'balance' }}
        >
          Discover clinics, pet doctors &amp; grooming services
        </h1>
        <p className="text-sm text-slate-600 mt-2 max-w-2xl">
          Compare consultation fees in PKR, clinic hours across Karachi neighbourhoods, and
          save your preferred clinics for quick re-booking.
        </p>

        {/* Filter Toolbar */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            {(
              [
                { id: 'all', label: 'All Services' },
                { id: 'vet', label: 'Veterinary Clinics' },
                { id: 'grooming', label: 'Grooming Studios' },
                { id: 'saved', label: `Saved (${savedProviderIds.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  typeFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search doctor, clinic, or specialty..."
                aria-label="Search clinics or groomers"
                className="w-full sm:w-64 pl-9 pr-3 py-2 min-h-[42px] text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
              />
            </div>

            <select
              value={neighbourhood}
              onChange={(e) => setNeighbourhood(e.target.value)}
              aria-label="Filter by Karachi neighbourhood"
              className="px-3 py-2 min-h-[42px] text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-teal-700 focus:outline-none cursor-pointer"
            >
              <option value="All">All Neighbourhoods</option>
              {KARACHI_NEIGHBOURHOODS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredProviders.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl py-14 px-6 text-center">
          <p className="text-base font-medium text-slate-900">
            No clinics or grooming studios match your filters
          </p>
          <p className="text-sm text-slate-500 mt-1 mb-5">
            Try clearing the neighbourhood filter or switching back to All Services.
          </p>
          <button
            type="button"
            onClick={() => {
              setTypeFilter('all');
              setNeighbourhood('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProviders.map((provider) => {
            const isSaved = savedProviderIds.includes(provider.id);
            return (
              <article
                key={provider.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <SmartImage
                    src={provider.imageUrl}
                    alt={`${provider.name} in ${provider.neighbourhood}`}
                    className="w-full h-full object-cover"
                    fallbackLabel={provider.name}
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  {/* Quiet 1-line unboxed metadata kicker */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-teal-800">
                      {provider.type === 'vet' ? 'Veterinary Clinic' : 'Grooming Studio'}
                      {provider.isEmergency247 ? ' · 24/7 Emergency' : ''}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-700 font-medium tabular-nums">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                      {provider.rating.toFixed(1)} ({provider.reviewCount})
                    </span>
                  </div>

                  <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                    {provider.name}
                  </h2>
                  <p className="text-sm font-medium text-slate-700 mt-0.5">
                    {provider.leadSpecialist}
                  </p>

                  <p className="mt-2.5 text-xs text-slate-500 leading-relaxed">
                    {provider.specialties.join(' · ')}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{provider.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                      <span className="font-mono tabular-nums">{provider.phone}</span>
                      <span aria-hidden="true">·</span>
                      <span>{provider.hours}</span>
                    </p>
                  </div>

                  <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] text-slate-500 block">Starting fee</span>
                      <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        PKR {provider.feePkr.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleSaveProvider(provider.id)}
                        aria-label={
                          isSaved
                            ? `Remove ${provider.name} from saved services`
                            : `Save ${provider.name} to favourites`
                        }
                        aria-pressed={isSaved}
                        className={`min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                          isSaved
                            ? 'border-teal-700 bg-teal-50 text-teal-800'
                            : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${isSaved ? 'fill-teal-700' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onBookProvider(provider)}
                        className="px-4 py-2 min-h-[42px] bg-teal-700 hover:bg-teal-800 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Book Visit
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
