export interface Restaurant {
  restaurantId: string;
  ownerId: string;
  name: string;
  address: Address;
  contactEmail: string;
  pictureUrls: string[];
  cuisine: Cuisine;
  defaultPreparationTimeMinutes: number;
  openingHours: Record<string, OpeningHours>;
  manuallyOpen: boolean;
  manuallyClosed: boolean;
  isOpen: boolean;
  availableDishesCount: number;
  pendingChangesCount: number;
  dishes: Dish[];
}

export interface Dish {
  dishId: string;
  restaurantId: string;
  published: PublishedDishData | null;
  draft: DraftDishData;
  state: DishState;
  hasPendingChanges: boolean;
  isAvailableForOrder: boolean;
  isVisible: boolean;
}

export interface Order {
  orderId: string;
  restaurantId: string;
  customer: Customer;
  deliveryAddress: DeliveryAddress;
  items: OrderItem[];
  totalAmount: number;
  state: OrderState;
  rejectionReason?: string;
  placedAt: string;
  decisionDeadline: string;
  acceptedAt?: string;
  readyAt?: string;
  pickedUpAt?: string;
  deliveredAt?: string;
  currentCourierLocation?: Coordinates;
}

export interface Address {
  street: string;
  number: string;
  postalCode: string;
  city: string;
  country: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface OpeningHours {
  openTime: string;
  closeTime: string;
}

export interface PublishedDishData {
  name: string;
  description: string;
  pictureUrl: string;
  type: DishType;
  price: number;
  foodTags: FoodTag[];
}

export interface DraftDishData {
  name: string;
  description: string;
  pictureUrl: string;
  type: DishType;
  price: number;
  foodTags: FoodTag[];
}

export interface Customer {
  name: string;
  email: string;
}

export interface DeliveryAddress {
  street: string;
  number: string;
  postalCode: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface OrderItem {
  dishId: string;
  dishName: string;
  priceAtOrder: number;
  quantity: number;
  totalPrice: number;
}

export type Cuisine = 
  | 'ITALIAN' 
  | 'FRENCH' 
  | 'JAPANESE' 
  | 'CHINESE' 
  | 'INDIAN' 
  | 'MEXICAN' 
  | 'THAI' 
  | 'GREEK' 
  | 'SPANISH' 
  | 'AMERICAN';

export type DishType = 'STARTER' | 'MAIN' | 'DESSERT';

export type FoodTag = 
  | 'VEGAN' 
  | 'VEGETARIAN' 
  | 'GLUTEN_FREE' 
  | 'LACTOSE_FREE' 
  | 'NUT_FREE' 
  | 'SPICY' 
  | 'HALAL' 
  | 'KOSHER';

export type DishState = 'PUBLISHED' | 'OUT_OF_STOCK' | 'UNPUBLISHED' | 'DRAFT';

export type OrderState = 
  | 'PENDING_DECISION'
  | 'ACCEPTED' 
  | 'REJECTED' 
  | 'READY_FOR_PICKUP' 
  | 'PICKED_UP' 
  | 'DELIVERED' 
  | 'CANCELLED';

export type DayOfWeek = 
  | 'MONDAY' 
  | 'TUESDAY' 
  | 'WEDNESDAY' 
  | 'THURSDAY' 
  | 'FRIDAY' 
  | 'SATURDAY' 
  | 'SUNDAY';

export interface User {
  id: string;
  name: string;
  roles: string[];
}

export type PriceRange = 'CHEAP' | 'REGULAR' | 'EXPENSIVE' | 'PREMIUM';

export interface PriceRangeEvolutionPoint {
  recordedAt: string;
  averageMenuPrice: number;
  priceRange: PriceRange;
  priceRangeSymbol: string;
}

export interface DeliveryEstimate {
  deliveryTimeMinutes: number;
  preparationTimeMinutes: number;
  busynessFactor: number;
  totalEstimatedMinutes: number;
}

export function toBackendFoodTag(tag: FoodTag): string {
  switch (tag) {
    case 'LACTOSE_FREE': return 'LACTOSE';
    case 'GLUTEN_FREE': return 'GLUTEN';
    case 'NUT_FREE': return 'NUTS';
    case 'FISH': return 'FISH';
    case 'SHELLFISH': return 'SHELLFISH';
    case 'EGGS': return 'EGGS';
    case 'SOY': return 'SOY';
    case 'VEGAN': return 'VEGAN';
    case 'VEGETARIAN': return 'VEGETARIAN';
    case 'HALAL': return 'HALAL';
    case 'KOSHER': return 'KOSHER';
    case 'SPICY': return 'SPICY';
    default: return tag;
  }
}

// Map backend FoodTag to frontend FoodTag
export function toFrontendFoodTag(tag: string): FoodTag {
  switch (tag) {
    case 'LACTOSE': return 'LACTOSE_FREE';
    case 'GLUTEN': return 'GLUTEN_FREE';
    case 'NUTS': return 'NUT_FREE';
    case 'FISH': return 'FISH';
    case 'SHELLFISH': return 'SHELLFISH';
    case 'EGGS': return 'EGGS';
    case 'SOY': return 'SOY';
    case 'VEGAN': return 'VEGAN';
    case 'VEGETARIAN': return 'VEGETARIAN';
    case 'HALAL': return 'HALAL';
    case 'KOSHER': return 'KOSHER';
    case 'SPICY': return 'SPICY';
    default: return tag as FoodTag;
  }
}