export type PetSpecies = 'Dog' | 'Cat' | 'Bird' | 'Rabbit';

export interface PetProfile {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  age: string;
  weightKg: number;
  neighbourhood: string;
  gender: 'Male' | 'Female';
  neutered: boolean;
  microchipId: string;
  avatarUrl: string;
  notes: string;
}

export type ReminderCategory =
  | 'Vaccination'
  | 'Deworming'
  | 'Flea & Tick'
  | 'Grooming'
  | 'Checkup';

export type ReminderStatus = 'Due Soon' | 'Overdue' | 'Completed';

export interface CareReminder {
  id: string;
  petId: string;
  title: string;
  category: ReminderCategory;
  dueDate: string; // YYYY-MM-DD
  status: ReminderStatus;
  clinicNote: string;
}

export type ProviderType = 'vet' | 'grooming';

export interface ServiceProvider {
  id: string;
  type: ProviderType;
  name: string;
  leadSpecialist: string;
  neighbourhood: string;
  address: string;
  hours: string;
  phone: string;
  feePkr: number;
  rating: number;
  reviewCount: number;
  specialties: string[];
  servicesOffered: string[];
  imageUrl: string;
  isEmergency247?: boolean;
}

export type ProductCategory =
  | 'Dry Food'
  | 'Wet Food'
  | 'Treats'
  | 'Accessories'
  | 'Hygiene';

export interface ShopProduct {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  petType: 'Dog' | 'Cat' | 'All Pets';
  weightOrSize: string;
  pricePkr: number;
  inStock: boolean;
  description: string;
  imageUrl: string;
}

export interface AdoptionPet {
  id: string;
  name: string;
  species: 'Cat' | 'Dog';
  breed: string;
  age: string;
  gender: 'Male' | 'Female';
  neighbourhood: string;
  shelterName: string;
  vaccinated: boolean;
  neutered: boolean;
  story: string;
  imageUrl: string;
}

export type AppointmentStatus = 'Confirmed' | 'Completed' | 'Cancelled';

export interface Appointment {
  id: string;
  petId: string;
  providerId: string;
  providerName: string;
  providerType: ProviderType;
  neighbourhood: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  feePkr: number;
  status: AppointmentStatus;
  notes: string;
}

export interface AdoptionInquiry {
  id: string;
  petId: string;
  petName: string;
  shelterName: string;
  applicantName: string;
  phone: string;
  neighbourhood: string;
  homeType: string;
  message: string;
  submittedAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface ShopOrder {
  id: string;
  items: { productName: string; quantity: number; pricePkr: number }[];
  totalPkr: number;
  neighbourhood: string;
  address: string;
  phone: string;
  placedAt: string;
}

export type NavSection = 'hub' | 'services' | 'shop' | 'adopt' | 'appointments';
