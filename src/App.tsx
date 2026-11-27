import { useEffect, useState } from 'react';
import { AdoptionView } from './components/AdoptionView';
import { AppointmentsView } from './components/AppointmentsView';
import { CareHubView } from './components/CareHubView';
import {
  AdoptionInquiryModal,
  BookingModal,
  PetFormModal,
  ReminderModal,
} from './components/Modals';
import { PetShopView } from './components/PetShopView';
import { ServicesDirectoryView } from './components/ServicesDirectoryView';
import { TopBar } from './components/TopBar';
import {
  ADOPTION_LISTINGS,
  INITIAL_APPOINTMENTS,
  INITIAL_PETS,
  INITIAL_REMINDERS,
  KARACHI_SERVICE_PROVIDERS,
  SHOP_PRODUCTS,
} from './data/karachiData';
import {
  AdoptionInquiry,
  AdoptionPet,
  Appointment,
  CareReminder,
  CartItem,
  NavSection,
  PetProfile,
  ServiceProvider,
  ShopOrder,
} from './types/pawpal';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('hub');
  const [servicesFilter, setServicesFilter] = useState<'all' | 'vet' | 'grooming' | 'saved'>('all');

  const [pets, setPets] = useState<PetProfile[]>(() =>
    loadStored('pawpal_pets_v1', INITIAL_PETS)
  );
  const [selectedPetId, setSelectedPetId] = useState<string>(() => {
    const loaded = loadStored<PetProfile[]>('pawpal_pets_v1', INITIAL_PETS);
    return loaded[0]?.id || '';
  });

  const [reminders, setReminders] = useState<CareReminder[]>(() =>
    loadStored('pawpal_reminders_v1', INITIAL_REMINDERS)
  );
  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    loadStored('pawpal_appointments_v1', INITIAL_APPOINTMENTS)
  );
  const [savedProviderIds, setSavedProviderIds] = useState<string[]>(() =>
    loadStored('pawpal_saved_providers_v1', ['srv-seaview-vet', 'srv-coastal-paws'])
  );
  const [savedProductIds, setSavedProductIds] = useState<string[]>(() =>
    loadStored('pawpal_saved_products_v1', ['prod-rc-persian'])
  );
  const [savedAdoptionIds, setSavedAdoptionIds] = useState<string[]>(() =>
    loadStored('pawpal_saved_adoptions_v1', [])
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadStored('pawpal_cart_v1', [])
  );
  const [orders, setOrders] = useState<ShopOrder[]>(() =>
    loadStored('pawpal_orders_v1', [])
  );
  const [recentOrder, setRecentOrder] = useState<ShopOrder | null>(null);
  const [adoptionInquiries, setAdoptionInquiries] = useState<AdoptionInquiry[]>(() =>
    loadStored('pawpal_adoption_inquiries_v1', [])
  );

  // Modal state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingProviderId, setBookingProviderId] = useState<string | undefined>(undefined);
  const [petModalOpen, setPetModalOpen] = useState(false);
  const [editingPet, setEditingPet] = useState<PetProfile | null>(null);
  const [reminderModalOpen, setReminderModalOpen] = useState(false);
  const [adoptionTargetPet, setAdoptionTargetPet] = useState<AdoptionPet | null>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Persist to localStorage
  useEffect(() => {
    window.localStorage.setItem('pawpal_pets_v1', JSON.stringify(pets));
  }, [pets]);

  useEffect(() => {
    window.localStorage.setItem('pawpal_reminders_v1', JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    window.localStorage.setItem('pawpal_appointments_v1', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    window.localStorage.setItem(
      'pawpal_saved_providers_v1',
      JSON.stringify(savedProviderIds)
    );
  }, [savedProviderIds]);

  useEffect(() => {
    window.localStorage.setItem(
      'pawpal_saved_products_v1',
      JSON.stringify(savedProductIds)
    );
  }, [savedProductIds]);

  useEffect(() => {
    window.localStorage.setItem(
      'pawpal_saved_adoptions_v1',
      JSON.stringify(savedAdoptionIds)
    );
  }, [savedAdoptionIds]);

  useEffect(() => {
    window.localStorage.setItem('pawpal_cart_v1', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem('pawpal_orders_v1', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    window.localStorage.setItem(
      'pawpal_adoption_inquiries_v1',
      JSON.stringify(adoptionInquiries)
    );
  }, [adoptionInquiries]);

  const handleNavigate = (section: NavSection) => {
    if (section === 'services') {
      setServicesFilter('all');
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pet handlers
  const handleSavePet = (petData: Omit<PetProfile, 'id'>, existingId?: string) => {
    if (existingId) {
      setPets((prev) =>
        prev.map((p) => (p.id === existingId ? { ...petData, id: existingId } : p))
      );
      showToast(`Updated ${petData.name}’s profile.`);
    } else {
      const newId = `pet-${Date.now()}`;
      setPets((prev) => [...prev, { ...petData, id: newId }]);
      setSelectedPetId(newId);
      showToast(`Added ${petData.name} to your pet profiles.`);
    }
  };

  const handleDeletePet = (petId: string) => {
    const target = pets.find((p) => p.id === petId);
    const remaining = pets.filter((p) => p.id !== petId);
    setPets(remaining);
    setReminders((prev) => prev.filter((r) => r.petId !== petId));
    if (selectedPetId === petId) {
      setSelectedPetId(remaining[0]?.id || '');
    }
    if (target) {
      showToast(`Removed ${target.name}’s profile.`);
    }
  };

  // Reminder handlers
  const handleToggleReminder = (reminderId: string) => {
    setReminders((prev) =>
      prev.map((rem) => {
        if (rem.id !== reminderId) return rem;
        const nextStatus =
          rem.status === 'Completed'
            ? rem.dueDate < '2026-11-27'
              ? 'Overdue'
              : 'Due Soon'
            : 'Completed';
        return { ...rem, status: nextStatus };
      })
    );
  };

  const handleAddReminder = (remData: Omit<CareReminder, 'id' | 'status'>) => {
    const status = remData.dueDate < '2026-11-27' ? 'Overdue' : 'Due Soon';
    const next: CareReminder = {
      ...remData,
      id: `rem-${Date.now()}`,
      status,
    };
    setReminders((prev) => [next, ...prev]);
    showToast(`Added reminder: ${remData.title}`);
  };

  const handleDeleteReminder = (reminderId: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== reminderId));
  };

  // Service & Booking handlers
  const handleOpenBooking = (provider?: ServiceProvider) => {
    setBookingProviderId(provider?.id);
    setBookingModalOpen(true);
  };

  const handleConfirmBooking = (aptData: Omit<Appointment, 'id' | 'status'>) => {
    const code = `APT-${Math.floor(2100 + Math.random() * 7800)}`;
    const newApt: Appointment = {
      ...aptData,
      id: code,
      status: 'Confirmed',
    };
    setAppointments((prev) => [newApt, ...prev]);
    showToast(`Confirmed ${aptData.serviceName} at ${aptData.providerName} (${code}).`);
  };

  const handleUpdateAppointmentStatus = (
    id: string,
    status: Appointment['status']
  ) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status } : apt))
    );
    showToast(`Appointment ${id} marked as ${status}.`);
  };

  const handleToggleSaveProvider = (providerId: string) => {
    setSavedProviderIds((prev) => {
      const exists = prev.includes(providerId);
      const next = exists
        ? prev.filter((id) => id !== providerId)
        : [...prev, providerId];
      showToast(exists ? 'Removed from saved services.' : 'Saved to favourite services.');
      return next;
    });
  };

  // Shop handlers
  const handleToggleSaveProduct = (productId: string) => {
    setSavedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
    const prod = SHOP_PRODUCTS.find((p) => p.id === productId);
    if (prod) showToast(`Added ${prod.name} to bag.`);
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handlePlaceOrder = (orderData: Omit<ShopOrder, 'id' | 'placedAt'>) => {
    const order: ShopOrder = {
      ...orderData,
      id: `ORD-${Math.floor(4100 + Math.random() * 5800)}`,
      placedAt: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [order, ...prev]);
    setRecentOrder(order);
    setCart([]);
    showToast(`Order ${order.id} placed for delivery in ${order.neighbourhood}.`);
  };

  // Adoption handlers
  const handleToggleSaveAdoption = (petId: string) => {
    setSavedAdoptionIds((prev) =>
      prev.includes(petId)
        ? prev.filter((id) => id !== petId)
        : [...prev, petId]
    );
  };

  const handleSubmitAdoptionInquiry = (
    inqData: Omit<AdoptionInquiry, 'id' | 'submittedAt'>
  ) => {
    const newInq: AdoptionInquiry = {
      ...inqData,
      id: `INQ-${Math.floor(100 + Math.random() * 899)}`,
      submittedAt: new Date().toISOString().slice(0, 10),
    };
    setAdoptionInquiries((prev) => [newInq, ...prev]);
    showToast(`Adoption inquiry sent for ${inqData.petName}.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-12">
        {activeSection === 'hub' && (
          <CareHubView
            pets={pets}
            selectedPetId={selectedPetId}
            onSelectPet={setSelectedPetId}
            onAddPet={() => {
              setEditingPet(null);
              setPetModalOpen(true);
            }}
            onEditPet={(pet) => {
              setEditingPet(pet);
              setPetModalOpen(true);
            }}
            onDeletePet={handleDeletePet}
            reminders={reminders}
            onToggleReminder={handleToggleReminder}
            onAddReminder={() => setReminderModalOpen(true)}
            onDeleteReminder={handleDeleteReminder}
            appointments={appointments}
            savedProviderIds={savedProviderIds}
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
            onOpenSavedTab={() => {
              setServicesFilter('saved');
              setActiveSection('services');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeSection === 'services' && (
          <ServicesDirectoryView
            key={servicesFilter}
            providers={KARACHI_SERVICE_PROVIDERS}
            savedProviderIds={savedProviderIds}
            onToggleSaveProvider={handleToggleSaveProvider}
            onBookProvider={(provider) => handleOpenBooking(provider)}
            initialFilter={servicesFilter}
          />
        )}

        {activeSection === 'shop' && (
          <PetShopView
            products={SHOP_PRODUCTS}
            cart={cart}
            savedProductIds={savedProductIds}
            onToggleSaveProduct={handleToggleSaveProduct}
            onAddToCart={handleAddToCart}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onPlaceOrder={handlePlaceOrder}
            recentOrder={recentOrder}
          />
        )}

        {activeSection === 'adopt' && (
          <AdoptionView
            listings={ADOPTION_LISTINGS}
            savedAdoptionIds={savedAdoptionIds}
            inquiries={adoptionInquiries}
            onToggleSaveAdoption={handleToggleSaveAdoption}
            onRequestAdoption={(pet) => setAdoptionTargetPet(pet)}
          />
        )}

        {activeSection === 'appointments' && (
          <AppointmentsView
            appointments={appointments}
            pets={pets}
            providers={KARACHI_SERVICE_PROVIDERS}
            savedProviderIds={savedProviderIds}
            adoptionInquiries={adoptionInquiries}
            adoptionListings={ADOPTION_LISTINGS}
            orders={orders}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
            onBookAgain={(providerId) => {
              const prov = KARACHI_SERVICE_PROVIDERS.find((p) => p.id === providerId);
              handleOpenBooking(prov);
            }}
            onOpenBooking={() => handleOpenBooking()}
            onToggleSaveProvider={handleToggleSaveProvider}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-display font-bold text-slate-900 text-sm">PawPal</span>
            <span aria-hidden="true"> · </span>
            <span>Because Every Pet Deserves Love!</span>
            <span aria-hidden="true"> · </span>
            <span>Karachi, Pakistan</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('services')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Vet Clinics
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('shop')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Pet Shop
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('adopt')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Adopt a Pet
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('appointments')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Visit History
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        pets={pets}
        providers={KARACHI_SERVICE_PROVIDERS}
        initialProviderId={bookingProviderId}
        initialPetId={selectedPetId}
        onConfirmBooking={handleConfirmBooking}
      />

      <PetFormModal
        isOpen={petModalOpen}
        onClose={() => setPetModalOpen(false)}
        editingPet={editingPet}
        onSavePet={handleSavePet}
      />

      <ReminderModal
        isOpen={reminderModalOpen}
        onClose={() => setReminderModalOpen(false)}
        pets={pets}
        initialPetId={selectedPetId}
        onAddReminder={handleAddReminder}
      />

      <AdoptionInquiryModal
        pet={adoptionTargetPet}
        onClose={() => setAdoptionTargetPet(null)}
        onSubmitInquiry={handleSubmitAdoptionInquiry}
      />

      {/* Live Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-xl shadow-lg max-w-sm"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
