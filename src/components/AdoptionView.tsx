import { useMemo, useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import { AdoptionInquiry, AdoptionPet } from '../types/pawpal';
import { SmartImage } from './SmartImage';

interface AdoptionViewProps {
  listings: AdoptionPet[];
  savedAdoptionIds: string[];
  inquiries: AdoptionInquiry[];
  onToggleSaveAdoption: (petId: string) => void;
  onRequestAdoption: (pet: AdoptionPet) => void;
}

export function AdoptionView({
  listings,
  savedAdoptionIds,
  inquiries,
  onToggleSaveAdoption,
  onRequestAdoption,
}: AdoptionViewProps) {
  const [speciesFilter, setSpeciesFilter] = useState<'All' | 'Cat' | 'Dog'>('All');

  const filteredListings = useMemo(() => {
    if (speciesFilter === 'All') return listings;
    return listings.filter((item) => item.species === speciesFilter);
  }, [listings, speciesFilter]);

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-teal-800 mb-2">
            Karachi Rescue &amp; Foster Network · Verified Shelters
          </p>
          <h1
            className="font-display text-3xl font-bold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Give a rescued companion a loving home
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Every pet listed on PawPal is health-checked by a partner Karachi veterinarian before
            joining a foster home.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
          {(['All', 'Cat', 'Dog'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSpeciesFilter(tab)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                speciesFilter === tab
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab === 'All' ? 'All Pets' : `${tab}s`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredListings.map((pet) => {
          const isSaved = savedAdoptionIds.includes(pet.id);
          const hasInquired = inquiries.some((inq) => inq.petId === pet.id);

          return (
            <article
              key={pet.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-slate-100 overflow-hidden">
                <SmartImage
                  src={pet.imageUrl}
                  alt={`${pet.name}, ${pet.breed} available for adoption in ${pet.neighbourhood}`}
                  className="w-full h-full object-cover"
                  fallbackLabel={pet.name}
                />
              </div>

              <div className="sm:col-span-7 p-5 flex flex-col">
                <p className="text-xs text-slate-500">
                  <span className="font-medium text-teal-800">{pet.species}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{pet.age}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{pet.neighbourhood}</span>
                </p>

                <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                  {pet.name}
                </h2>
                <p className="text-xs font-medium text-slate-600 mt-0.5">
                  {pet.breed} · {pet.gender}
                </p>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">
                  {pet.story}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                  <p>
                    <span className="text-slate-500">Rescue Group: </span>
                    <span className="font-medium text-slate-800">{pet.shelterName}</span>
                  </p>
                  <p>
                    {pet.vaccinated ? 'Vaccinated' : 'Vaccination Scheduled'}
                    <span aria-hidden="true"> · </span>
                    {pet.neutered ? 'Neutered / Spayed' : 'Not Yet Neutered'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleSaveAdoption(pet.id)}
                    aria-label={
                      isSaved
                        ? `Remove ${pet.name} from saved adoptions`
                        : `Save ${pet.name}`
                    }
                    className={`min-h-[42px] px-3 inline-flex items-center gap-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      isSaved
                        ? 'border-teal-700 bg-teal-50 text-teal-800'
                        : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${isSaved ? 'fill-teal-700' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestAdoption(pet)}
                    className={`px-4 py-2 min-h-[42px] rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      hasInquired
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-teal-700 hover:bg-teal-800 text-white'
                    }`}
                  >
                    {hasInquired && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{hasInquired ? 'Inquiry Sent (Send Another)' : 'Inquire to Adopt'}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
