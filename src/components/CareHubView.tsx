import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Edit3,
  Plus,
  Trash2,
} from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/karachiData';
import {
  Appointment,
  CareReminder,
  NavSection,
  PetProfile,
} from '../types/pawpal';
import { SmartImage } from './SmartImage';

interface CareHubViewProps {
  pets: PetProfile[];
  selectedPetId: string;
  onSelectPet: (petId: string) => void;
  onAddPet: () => void;
  onEditPet: (pet: PetProfile) => void;
  onDeletePet: (petId: string) => void;
  reminders: CareReminder[];
  onToggleReminder: (reminderId: string) => void;
  onAddReminder: () => void;
  onDeleteReminder: (reminderId: string) => void;
  appointments: Appointment[];
  savedProviderIds: string[];
  onNavigate: (section: NavSection) => void;
  onOpenBooking: () => void;
  onOpenSavedTab: () => void;
}

export function CareHubView({
  pets,
  selectedPetId,
  onSelectPet,
  onAddPet,
  onEditPet,
  onDeletePet,
  reminders,
  onToggleReminder,
  onAddReminder,
  onDeleteReminder,
  appointments,
  savedProviderIds,
  onNavigate,
  onOpenBooking,
  onOpenSavedTab,
}: CareHubViewProps) {
  const [reminderStatusFilter, setReminderStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [reminderPetScope, setReminderPetScope] = useState<'selected' | 'all'>('all');

  const selectedPet = pets.find((p) => p.id === selectedPetId) || pets[0] || null;
  const pendingRemindersCount = reminders.filter((r) => r.status !== 'Completed').length;
  const upcomingAppointmentsCount = appointments.filter((a) => a.status === 'Confirmed').length;

  const filteredReminders = reminders.filter((rem) => {
    if (reminderPetScope === 'selected' && selectedPet && rem.petId !== selectedPet.id) {
      return false;
    }
    if (reminderStatusFilter === 'pending') {
      return rem.status !== 'Completed';
    }
    if (reminderStatusFilter === 'completed') {
      return rem.status === 'Completed';
    }
    return true;
  });

  const getPetName = (petId: string) =>
    pets.find((p) => p.id === petId)?.name || 'Pet';

  const renderReminderStatus = (status: CareReminder['status']) => {
    if (status === 'Completed') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          Completed
        </span>
      );
    }
    if (status === 'Overdue') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-red-700 whitespace-nowrap">
          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
          Overdue
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 whitespace-nowrap">
        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
        Due Soon
      </span>
    );
  };

  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
          <p className="text-xs font-medium text-teal-800 tracking-wide mb-3">
            Karachi Pet Care Platform · Clifton, DHA, PECHS &amp; Gulshan
          </p>
          <h1
            className="font-display font-bold text-slate-900 tracking-tight leading-[1.12] mb-4"
            style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)', textWrap: 'balance' }}
          >
            Thoughtful care for every pet, right in Karachi.
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-xl mb-6">
            Keep pet health profiles organized, stay on top of vaccinations, book verified
            veterinary clinics and grooming studios, and shop trusted daily essentials.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-5 py-2.5 min-h-[44px] bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Vet or Groomer
            </button>
            <button
              type="button"
              onClick={onAddPet}
              className="px-5 py-2.5 min-h-[44px] bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add Pet Profile
            </button>
          </div>
          <p className="mt-6 text-xs text-slate-500">
            PawPal — Happy Pets, Happy Hearts · Making pet parenting easier, one paw at a time.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[260px] lg:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            <SmartImage
              src={HERO_IMAGE_URL}
              alt="Golden retriever dog and ginger cat resting comfortably together on a sunlit Karachi courtyard rug"
              className="w-full h-full lg:h-full object-cover"
              fallbackLabel="PawPal Karachi Pet Care"
            />
          </div>
        </div>
      </section>

      {/* 4-Column Summary Strip */}
      <section
        aria-label="Care overview metrics"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Pet Profiles</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {pets.length}
          </p>
          <button
            type="button"
            onClick={onAddPet}
            className="mt-2 text-xs font-medium text-teal-700 hover:text-teal-900 cursor-pointer"
          >
            Add another pet →
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Pending Care Reminders</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {pendingRemindersCount}
          </p>
          <button
            type="button"
            onClick={onAddReminder}
            className="mt-2 text-xs font-medium text-teal-700 hover:text-teal-900 cursor-pointer"
          >
            Schedule reminder →
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Upcoming Visits</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {upcomingAppointmentsCount}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('appointments')}
            className="mt-2 text-xs font-medium text-teal-700 hover:text-teal-900 cursor-pointer"
          >
            View history →
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Saved Services</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {savedProviderIds.length}
          </p>
          <button
            type="button"
            onClick={onOpenSavedTab}
            className="mt-2 text-xs font-medium text-teal-700 hover:text-teal-900 cursor-pointer"
          >
            Browse favourites →
          </button>
        </div>
      </section>

      {/* Main 2-Column Workspace: Pet Profiles + Care Reminders */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Pet Profiles */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Your Pet Profiles
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Select a pet to review health details or edit profile
              </p>
            </div>
            <button
              type="button"
              onClick={onAddPet}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              New Pet
            </button>
          </div>

          {pets.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-slate-800">No pet profiles yet</p>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                Create a profile to track vaccinations, weight, and vet visits.
              </p>
              <button
                type="button"
                onClick={onAddPet}
                className="px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
              >
                Create First Pet Profile
              </button>
            </div>
          ) : (
            <>
              {/* Pet switcher strip */}
              <div className="flex flex-wrap gap-2 py-4 border-b border-slate-100">
                {pets.map((pet) => {
                  const active = selectedPet?.id === pet.id;
                  return (
                    <button
                      key={pet.id}
                      type="button"
                      onClick={() => onSelectPet(pet.id)}
                      className={`inline-flex items-center gap-2.5 px-3 py-2 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <SmartImage
                        src={pet.avatarUrl}
                        alt={pet.name}
                        className="w-6 h-6 rounded-full object-cover shrink-0"
                      />
                      <span className="whitespace-nowrap">{pet.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Selected pet detail sheet (no nested cards; clean hairline rows) */}
              {selectedPet && (
                <div className="pt-5">
                  <div className="flex items-start gap-4">
                    <SmartImage
                      src={selectedPet.avatarUrl}
                      alt={selectedPet.name}
                      className="w-20 h-20 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-xl font-bold text-slate-900 truncate">
                            {selectedPet.name}
                          </h3>
                          <p className="text-sm text-slate-600 mt-0.5">
                            {selectedPet.breed} · {selectedPet.species}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => onEditPet(selectedPet)}
                            aria-label={`Edit ${selectedPet.name}`}
                            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" aria-hidden="true" />
                          </button>
                          {pets.length > 1 && (
                            <button
                              type="button"
                              onClick={() => onDeletePet(selectedPet.id)}
                              aria-label={`Remove ${selectedPet.name}`}
                              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 mt-1.5">
                        {selectedPet.neighbourhood}, Karachi
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-y-3 gap-x-4 pt-4 border-t border-slate-100 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Age</dt>
                      <dd className="font-medium text-slate-900 tabular-nums mt-0.5">
                        {selectedPet.age}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Weight</dt>
                      <dd className="font-medium text-slate-900 tabular-nums mt-0.5">
                        {selectedPet.weightKg} kg
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Gender &amp; Status</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {selectedPet.gender} · {selectedPet.neutered ? 'Neutered / Spayed' : 'Intact'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Microchip ID</dt>
                      <dd className="font-mono text-xs text-slate-800 mt-1">
                        {selectedPet.microchipId || 'Not registered'}
                      </dd>
                    </div>
                  </dl>

                  {selectedPet.notes && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs text-slate-500 mb-1">Care Notes</p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {selectedPet.notes}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Right: Vaccination & Care Reminders */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Vaccination &amp; Care Reminders
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Track boosters, deworming, tick prevention, and grooming dates
              </p>
            </div>
            <button
              type="button"
              onClick={onAddReminder}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Reminder
            </button>
          </div>

          {/* Filter controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-4 border-b border-slate-100">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(['all', 'pending', 'completed'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setReminderStatusFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    reminderStatusFilter === tab
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'all' ? 'All' : tab === 'pending' ? 'Due & Overdue' : 'Completed'}
                </button>
              ))}
            </div>

            {selectedPet && (
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setReminderPetScope('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    reminderPetScope === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All Pets
                </button>
                <button
                  type="button"
                  onClick={() => setReminderPetScope('selected')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    reminderPetScope === 'selected'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {selectedPet.name} Only
                </button>
              </div>
            )}
          </div>

          {/* Reminders list */}
          {filteredReminders.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-slate-800">
                No reminders match this filter
              </p>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                Add a vaccination booster, deworming date, or grooming session.
              </p>
              <button
                type="button"
                onClick={onAddReminder}
                className="px-4 py-2 text-sm font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer"
              >
                Add New Reminder
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {filteredReminders.map((rem) => {
                const isDone = rem.status === 'Completed';
                return (
                  <li
                    key={rem.id}
                    className="py-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => onToggleReminder(rem.id)}
                        aria-label={
                          isDone
                            ? `Mark ${rem.title} as pending`
                            : `Mark ${rem.title} as completed`
                        }
                        className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-lg hover:bg-slate-100 shrink-0 cursor-pointer"
                      >
                        <span
                          className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                            isDone
                              ? 'bg-teal-700 border-teal-700 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {isDone && (
                            <svg
                              viewBox="0 0 12 12"
                              className="w-3 h-3 fill-none stroke-current stroke-2"
                              aria-hidden="true"
                            >
                              <path d="M2.5 6.5L5 9L9.5 3.5" />
                            </svg>
                          )}
                        </span>
                      </button>

                      <div className="min-w-0 pt-1">
                        <p
                          className={`text-sm font-medium ${
                            isDone ? 'line-through text-slate-400' : 'text-slate-900'
                          }`}
                        >
                          {rem.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          <span>{getPetName(rem.petId)}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{rem.category}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="font-mono tabular-nums">{rem.dueDate}</span>
                        </p>
                        {rem.clinicNote && (
                          <p className="text-xs text-slate-500 mt-1">{rem.clinicNote}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 pt-1">
                      {renderReminderStatus(rem.status)}
                      <button
                        type="button"
                        onClick={() => onDeleteReminder(rem.id)}
                        aria-label={`Delete ${rem.title}`}
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
