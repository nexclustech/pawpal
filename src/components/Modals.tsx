import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  KARACHI_NEIGHBOURHOODS,
  PET_AVATAR_PRESETS,
} from '../data/karachiData';
import {
  AdoptionInquiry,
  AdoptionPet,
  Appointment,
  CareReminder,
  PetProfile,
  PetSpecies,
  ReminderCategory,
  ServiceProvider,
} from '../types/pawpal';

/* ---------- 1. Booking Modal (Vet & Grooming) ---------- */
interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  pets: PetProfile[];
  providers: ServiceProvider[];
  initialProviderId?: string;
  initialPetId?: string;
  onConfirmBooking: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
}

const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '04:00 PM',
  '06:30 PM',
  '08:00 PM',
];

export function BookingModal({
  isOpen,
  onClose,
  pets,
  providers,
  initialProviderId,
  initialPetId,
  onConfirmBooking,
}: BookingModalProps) {
  const [providerId, setProviderId] = useState(
    initialProviderId || providers[0]?.id || ''
  );
  const [petId, setPetId] = useState(initialPetId || pets[0]?.id || '');
  const selectedProvider =
    providers.find((p) => p.id === providerId) || providers[0];

  const [serviceName, setServiceName] = useState(
    selectedProvider?.servicesOffered[0] || ''
  );
  const [date, setDate] = useState('2026-12-03');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      const nextProvId = initialProviderId || providers[0]?.id || '';
      setProviderId(nextProvId);
      const prov = providers.find((p) => p.id === nextProvId) || providers[0];
      setServiceName(prov?.servicesOffered[0] || '');
      setPetId(initialPetId || pets[0]?.id || '');
      setNotes('');
      setError('');
    }
  }, [isOpen, initialProviderId, initialPetId, providers, pets]);

  if (!isOpen) return null;

  const handleProviderChange = (nextId: string) => {
    setProviderId(nextId);
    const prov = providers.find((p) => p.id === nextId);
    if (prov) {
      setServiceName(prov.servicesOffered[0] || '');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProvider || !petId || !date || !serviceName) {
      setError('Please select a pet, clinic or grooming studio, service, and date.');
      return;
    }
    onConfirmBooking({
      petId,
      providerId: selectedProvider.id,
      providerName: selectedProvider.name,
      providerType: selectedProvider.type,
      neighbourhood: selectedProvider.neighbourhood,
      serviceName,
      date,
      timeSlot,
      feePkr: selectedProvider.feePkr,
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Book Veterinary or Grooming Appointment"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Book Vet or Grooming Visit
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Instant confirmation with verified Karachi clinics &amp; studios
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {pets.length === 0 ? (
            <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
              Please create a pet profile first before booking an appointment.
            </p>
          ) : (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Select Pet
                </label>
                <select
                  value={petId}
                  onChange={(e) => setPetId(e.target.value)}
                  className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {pets.map((pet) => (
                    <option key={pet.id} value={pet.id}>
                      {pet.name} ({pet.species} · {pet.breed})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Clinic or Grooming Studio
                </label>
                <select
                  value={providerId}
                  onChange={(e) => handleProviderChange(e.target.value)}
                  className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
                >
                  {providers.map((prov) => (
                    <option key={prov.id} value={prov.id}>
                      {prov.name} ({prov.neighbourhood} ·{' '}
                      {prov.type === 'vet' ? 'Vet' : 'Grooming'})
                    </option>
                  ))}
                </select>
              </div>

              {selectedProvider && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Service Package
                  </label>
                  <select
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    {selectedProvider.servicesOffered.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white font-mono"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Notes for Doctor or Groomer (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any symptoms, coat sensitivities, or vaccination booklet notes..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              {selectedProvider && (
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-sm">
                  <span className="text-slate-600">Standard Consultation / Session Fee</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    PKR {selectedProvider.feePkr.toLocaleString()}
                  </span>
                </div>
              )}

              {error && <p className="text-xs text-red-700 font-medium">{error}</p>}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 min-h-[42px] text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 min-h-[42px] text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                >
                  Confirm Appointment
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

/* ---------- 2. Pet Profile Create / Edit Modal ---------- */
interface PetFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingPet: PetProfile | null;
  onSavePet: (pet: Omit<PetProfile, 'id'>, existingId?: string) => void;
}

export function PetFormModal({
  isOpen,
  onClose,
  editingPet,
  onSavePet,
}: PetFormModalProps) {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<PetSpecies>('Dog');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [weightKg, setWeightKg] = useState('5');
  const [neighbourhood, setNeighbourhood] = useState<string>(KARACHI_NEIGHBOURHOODS[0]);
  const [gender, setGender] = useState<'Male' | 'Female'>('Male');
  const [neutered, setNeutered] = useState(true);
  const [microchipId, setMicrochipId] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (editingPet) {
        setName(editingPet.name);
        setSpecies(editingPet.species);
        setBreed(editingPet.breed);
        setAge(editingPet.age);
        setWeightKg(String(editingPet.weightKg));
        setNeighbourhood(editingPet.neighbourhood);
        setGender(editingPet.gender);
        setNeutered(editingPet.neutered);
        setMicrochipId(editingPet.microchipId);
        setNotes(editingPet.notes);
      } else {
        setName('');
        setSpecies('Cat');
        setBreed('');
        setAge('1 yr');
        setWeightKg('4.0');
        setNeighbourhood(KARACHI_NEIGHBOURHOODS[0]);
        setGender('Female');
        setNeutered(false);
        setMicrochipId('');
        setNotes('');
      }
      setError('');
    }
  }, [isOpen, editingPet]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !breed.trim() || !age.trim()) {
      setError('Please enter your pet’s name, breed, and age.');
      return;
    }
    const parsedWeight = Number.parseFloat(weightKg);
    onSavePet(
      {
        name: name.trim(),
        species,
        breed: breed.trim(),
        age: age.trim(),
        weightKg: Number.isFinite(parsedWeight) && parsedWeight > 0 ? parsedWeight : 1,
        neighbourhood,
        gender,
        neutered,
        microchipId: microchipId.trim(),
        avatarUrl:
          editingPet?.avatarUrl ||
          PET_AVATAR_PRESETS[species] ||
          PET_AVATAR_PRESETS.Cat,
        notes: notes.trim(),
      },
      editingPet?.id
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={editingPet ? 'Edit Pet Profile' : 'Add Pet Profile'}
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {editingPet ? `Edit ${editingPet.name}` : 'Create Pet Profile'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pet form"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Pet Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Coco"
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Species
              </label>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value as PetSpecies)}
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="Cat">Cat</option>
                <option value="Dog">Dog</option>
                <option value="Bird">Bird</option>
                <option value="Rabbit">Rabbit</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Breed
              </label>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="e.g. Siamese / Labrador"
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Karachi Neighbourhood
              </label>
              <select
                value={neighbourhood}
                onChange={(e) => setNeighbourhood(e.target.value)}
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
              >
                {KARACHI_NEIGHBOURHOODS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Age
              </label>
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="2 yrs"
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Weight (kg)
              </label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Gender
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as 'Male' | 'Female')}
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Microchip ID (Optional)
              </label>
              <input
                type="text"
                value={microchipId}
                onChange={(e) => setMicrochipId(e.target.value)}
                placeholder="e.g. KHI-5102-CT"
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg font-mono"
              />
            </div>
            <label className="flex items-center gap-2.5 pt-5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={neutered}
                onChange={(e) => setNeutered(e.target.checked)}
                className="w-4 h-4 accent-teal-700 rounded"
              />
              <span>Neutered / Spayed</span>
            </label>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Diet &amp; Care Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Feeding preferences, allergies, or vet instructions..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>

          {error && <p className="text-xs text-red-700 font-medium">{error}</p>}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[42px] text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 min-h-[42px] text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
            >
              {editingPet ? 'Save Changes' : 'Create Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ---------- 3. Add Care Reminder Modal ---------- */
interface ReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  pets: PetProfile[];
  initialPetId?: string;
  onAddReminder: (reminder: Omit<CareReminder, 'id' | 'status'>) => void;
}

export function ReminderModal({
  isOpen,
  onClose,
  pets,
  initialPetId,
  onAddReminder,
}: ReminderModalProps) {
  const [petId, setPetId] = useState(initialPetId || pets[0]?.id || '');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ReminderCategory>('Vaccination');
  const [dueDate, setDueDate] = useState('2026-12-12');
  const [clinicNote, setClinicNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPetId(initialPetId || pets[0]?.id || '');
      setTitle('');
      setCategory('Vaccination');
      setDueDate('2026-12-12');
      setClinicNote('');
      setError('');
    }
  }, [isOpen, initialPetId, pets]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!petId || !title.trim() || !dueDate) {
      setError('Please select a pet, enter a reminder title, and pick a due date.');
      return;
    }
    onAddReminder({
      petId,
      title: title.trim(),
      category,
      dueDate,
      clinicNote: clinicNote.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Add Vaccination or Care Reminder"
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Add Care Reminder
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reminder modal"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Pet</label>
            <select
              value={petId}
              onChange={(e) => setPetId(e.target.value)}
              className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
            >
              {pets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.species})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Reminder Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Rabies Booster / Monthly Deworming"
              className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ReminderCategory)}
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="Vaccination">Vaccination</option>
                <option value="Deworming">Deworming</option>
                <option value="Flea & Tick">Flea &amp; Tick</option>
                <option value="Grooming">Grooming</option>
                <option value="Checkup">Checkup</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Clinic or Care Note (Optional)
            </label>
            <input
              type="text"
              value={clinicNote}
              onChange={(e) => setClinicNote(e.target.value)}
              placeholder="e.g. Seaview Veterinary Hospital"
              className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg"
            />
          </div>

          {error && <p className="text-xs text-red-700 font-medium">{error}</p>}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[42px] text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 min-h-[42px] text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
            >
              Save Reminder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ---------- 4. Adoption Inquiry Modal ---------- */
interface AdoptionInquiryModalProps {
  pet: AdoptionPet | null;
  onClose: () => void;
  onSubmitInquiry: (inquiry: Omit<AdoptionInquiry, 'id' | 'submittedAt'>) => void;
}

export function AdoptionInquiryModal({
  pet,
  onClose,
  onSubmitInquiry,
}: AdoptionInquiryModalProps) {
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [neighbourhood, setNeighbourhood] = useState<string>(KARACHI_NEIGHBOURHOODS[0]);
  const [homeType, setHomeType] = useState('House with Courtyard');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (pet) {
      setApplicantName('');
      setPhone('');
      setNeighbourhood(KARACHI_NEIGHBOURHOODS[0]);
      setHomeType('House with Courtyard');
      setMessage('');
      setError('');
    }
  }, [pet]);

  if (!pet) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !phone.trim()) {
      setError('Please enter your name and Karachi contact number.');
      return;
    }
    onSubmitInquiry({
      petId: pet.id,
      petName: pet.name,
      shelterName: pet.shelterName,
      applicantName: applicantName.trim(),
      phone: phone.trim(),
      neighbourhood,
      homeType,
      message: message.trim() || `Interested in meeting ${pet.name} for adoption.`,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Adoption Inquiry for ${pet.name}`}
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Inquire to Adopt {pet.name}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{pet.shelterName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close adoption inquiry"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Your Full Name
            </label>
            <input
              type="text"
              value={applicantName}
              onChange={(e) => setApplicantName(e.target.value)}
              placeholder="e.g. Sara Siddiqui"
              className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Phone / WhatsApp
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+92 300 0000000"
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Neighbourhood
              </label>
              <select
                value={neighbourhood}
                onChange={(e) => setNeighbourhood(e.target.value)}
                className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
              >
                {KARACHI_NEIGHBOURHOODS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Home Environment
            </label>
            <select
              value={homeType}
              onChange={(e) => setHomeType(e.target.value)}
              className="w-full px-3 py-2 min-h-[42px] text-sm border border-slate-300 rounded-lg bg-white"
            >
              <option value="House with Courtyard">House with Courtyard</option>
              <option value="Apartment (Indoor Only)">Apartment (Indoor Only)</option>
              <option value="Multi-Pet Household">Multi-Pet Household</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Message for Foster Caregiver
            </label>
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Share your experience with ${pet.species.toLowerCase()}s or preferred meet-and-greet day...`}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>

          {error && <p className="text-xs text-red-700 font-medium">{error}</p>}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[42px] text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 min-h-[42px] text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
            >
              Send Adoption Inquiry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
