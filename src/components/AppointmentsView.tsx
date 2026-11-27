import { useState } from 'react';
import { CheckCircle2, Clock, Trash2, XCircle } from 'lucide-react';
import {
  AdoptionInquiry,
  AdoptionPet,
  Appointment,
  PetProfile,
  ServiceProvider,
  ShopOrder,
} from '../types/pawpal';

interface AppointmentsViewProps {
  appointments: Appointment[];
  pets: PetProfile[];
  providers: ServiceProvider[];
  savedProviderIds: string[];
  adoptionInquiries: AdoptionInquiry[];
  adoptionListings: AdoptionPet[];
  orders: ShopOrder[];
  onUpdateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  onBookAgain: (providerId: string) => void;
  onOpenBooking: () => void;
  onToggleSaveProvider: (providerId: string) => void;
}

export function AppointmentsView({
  appointments,
  pets,
  providers,
  savedProviderIds,
  adoptionInquiries,
  orders,
  onUpdateAppointmentStatus,
  onBookAgain,
  onOpenBooking,
  onToggleSaveProvider,
}: AppointmentsViewProps) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'history' | 'saved' | 'inquiries'>(
    'upcoming'
  );

  const getPetName = (petId: string) =>
    pets.find((p) => p.id === petId)?.name || 'Pet';

  const upcomingAppointments = appointments.filter((a) => a.status === 'Confirmed');
  const pastAppointments = appointments.filter((a) => a.status !== 'Confirmed');
  const savedProviders = providers.filter((p) => savedProviderIds.includes(p.id));

  const renderStatus = (status: Appointment['status']) => {
    if (status === 'Confirmed') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-800 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          Confirmed
        </span>
      );
    }
    if (status === 'Completed') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          Completed
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap">
        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
        Cancelled
      </span>
    );
  };

  const renderAppointmentList = (list: Appointment[], emptyTitle: string, emptyBody: string) => {
    if (list.length === 0) {
      return (
        <div className="bg-white border border-slate-200 rounded-xl py-14 px-6 text-center">
          <p className="text-base font-medium text-slate-900">{emptyTitle}</p>
          <p className="text-sm text-slate-500 mt-1 mb-5">{emptyBody}</p>
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
          >
            Book Vet or Grooming Visit
          </button>
        </div>
      );
    }

    return (
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Ref</th>
                <th className="py-3 px-4">Pet</th>
                <th className="py-3 px-4">Clinic / Studio</th>
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Date &amp; Time</th>
                <th className="py-3 px-4 text-right">Fee</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {list.map((apt) => (
                <tr key={apt.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-500 whitespace-nowrap">
                    {apt.id}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                    {getPetName(apt.petId)}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-slate-900">{apt.providerName}</div>
                    <div className="text-xs text-slate-500">
                      {apt.providerType === 'vet' ? 'Veterinary' : 'Grooming'} · {apt.neighbourhood}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">
                    <div>{apt.serviceName}</div>
                    {apt.notes && (
                      <div className="text-xs text-slate-500 mt-0.5 max-w-xs truncate">
                        {apt.notes}
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                    <div>{apt.date}</div>
                    <div className="text-slate-500">{apt.timeSlot}</div>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                    PKR {apt.feePkr.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4">{renderStatus(apt.status)}</td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    {apt.status === 'Confirmed' ? (
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateAppointmentStatus(apt.id, 'Completed')}
                          className="px-2.5 py-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-md cursor-pointer"
                        >
                          Mark Done
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateAppointmentStatus(apt.id, 'Cancelled')}
                          className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onBookAgain(apt.providerId)}
                        className="px-3 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-md cursor-pointer"
                      >
                        Book Again
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-teal-800 mb-2">
            Visit History &amp; Saved Directory
          </p>
          <h1
            className="font-display text-3xl font-bold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Appointments, saved services &amp; activity
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Manage upcoming vet and grooming visits, review past consultations, and revisit your
            saved Karachi pet services.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenBooking}
          className="px-4 py-2.5 min-h-[44px] bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
        >
          Book New Appointment
        </button>
      </div>

      {/* Tabs */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
        {(
          [
            { id: 'upcoming', label: `Upcoming (${upcomingAppointments.length})` },
            { id: 'history', label: `Past History (${pastAppointments.length})` },
            { id: 'saved', label: `Saved Services (${savedProviders.length})` },
            {
              id: 'inquiries',
              label: `Orders & Inquiries (${orders.length + adoptionInquiries.length})`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'upcoming' &&
        renderAppointmentList(
          upcomingAppointments,
          'No upcoming appointments',
          'Schedule a vet checkup, vaccination booster, or grooming session in Karachi.'
        )}

      {activeTab === 'history' &&
        renderAppointmentList(
          pastAppointments,
          'No past appointments recorded yet',
          'Completed and cancelled visits will appear here for easy reference.'
        )}

      {activeTab === 'saved' && (
        <>
          {savedProviders.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl py-14 px-6 text-center">
              <p className="text-base font-medium text-slate-900">No saved services yet</p>
              <p className="text-sm text-slate-500 mt-1">
                Bookmark veterinary clinics or grooming studios from the directory for quick access.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
              {savedProviders.map((provider) => (
                <div
                  key={provider.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-medium text-teal-800">
                      {provider.type === 'vet' ? 'Veterinary Clinic' : 'Grooming Studio'} ·{' '}
                      {provider.neighbourhood}
                    </p>
                    <h2 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                      {provider.name}
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {provider.leadSpecialist} ·{' '}
                      <span className="font-mono tabular-nums">
                        PKR {provider.feePkr.toLocaleString()}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleSaveProvider(provider.id)}
                      aria-label={`Remove ${provider.name} from saved services`}
                      className="min-h-[40px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 border border-slate-200 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Remove
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookAgain(provider.id)}
                      className="min-h-[40px] px-4 text-xs font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                    >
                      Book Visit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'inquiries' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900 pb-3 border-b border-slate-200">
              Adoption Inquiries ({adoptionInquiries.length})
            </h2>
            {adoptionInquiries.length === 0 ? (
              <p className="text-sm text-slate-500 py-8 text-center">
                No adoption inquiries submitted yet.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {adoptionInquiries.map((inq) => (
                  <li key={inq.id} className="py-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {inq.petName} — {inq.shelterName}
                      </p>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {inq.submittedAt}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Applicant: {inq.applicantName} · {inq.neighbourhood} · {inq.homeType}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{inq.message}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900 pb-3 border-b border-slate-200">
              Shop Orders ({orders.length})
            </h2>
            {orders.length === 0 ? (
              <p className="text-sm text-slate-500 py-8 text-center">
                No pet shop orders placed yet.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {orders.map((ord) => (
                  <li key={ord.id} className="py-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900 font-mono">
                        {ord.id} · {ord.neighbourhood}
                      </p>
                      <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                        PKR {ord.totalPkr.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {ord.items.map((i) => `${i.productName} ×${i.quantity}`).join(', ')}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Deliver to {ord.address} · Placed {ord.placedAt}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
