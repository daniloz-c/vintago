export interface Category {
  id: string;
  name: string;
  iconName: string;
  description: string;
}

export interface CatalogItem {
  id?: string;
  supplierId?: string;
  name: string;
  category: string; // matches Category.id
  year: number | string;
  photos: string[]; // at least 3 URL/base64 strings
  price: string; // base price
  immediateAvailable: boolean; // ready for immediate delivery (no current bookings / free)
  reservedDates: string[]; // dates that are booked e.g., ["2026-06-12", "2026-06-20"]
  description?: string;
}

export interface Review {
  id: string;
  supplierId?: string;
  author: string;
  company: string; // e.g. "Casamento Amanda & Renato"
  rating: number;
  comment: string;
  date: string;
}

export interface Supplier {
  id: string;
  name: string; // Nome da garagem
  ownerName: string; // Nome do dono
  location: string;
  contactEmail: string;
  contactPhone: string;
  logo: string;
  lat: number;
  lng: number;
  rating: number;
  reviewsCount: number;
  fastDelivery: boolean; // has at least one car for immediate delivery
  deliveryTime: string;
  minOrderValue?: number;
  whatsappUrl?: string;
  description: string;
  verified: boolean;
  catalogItems: CatalogItem[];
  reviews: Review[];
}

export interface EmergencyRequest {
  id: string;
  companyName: string; // Nome do noivo/cliente emitente
  categoryName: string; // Nome do tipo solicitado
  categoryId: string; // Categoria solicitada (para focar filtros)
  itemDescription: string; // Descrição do imprevisto / Modelo que quebrou
  address: string; // Localização do evento
  timestamp: string;
  lat: number;
  lng: number;
  creatorEmail?: string; // Vincula ao cliente específico que postou
}

export interface ClienteProfile {
  nomeCompleto: string;
  email: string;
  telefone: string;
  endereco: string; // Localização do cliente
}

export interface FornecedorProfile {
  nomeGaragem: string;
  nomeProprietario: string;
  email: string;
  telefone: string;
  endereco: string; // Localização da garagem
}

export interface UserSession {
  userType: "cliente" | "fornecedor" | null;
  password?: string;
  clienteData: ClienteProfile | null;
  fornecedorData: FornecedorProfile | null;
}
