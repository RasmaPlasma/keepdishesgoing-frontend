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

export type DishState = 'PUBLISHED' | 'OUT_OF_STOCK' | 'UNPUBLISHED';

export type OrderState = 
  | 'PENDING_DECISION'
  | 'ACCEPTED' 
  | 'REJECTED' 
  | 'READY' 
  | 'PICKED_UP' 
  | 'DELIVERED' 
  | 'AUTO_DECLINED';

export type DayOfWeek = 
  | 'MONDAY' 
  | 'TUESDAY' 
  | 'WEDNESDAY' 
  | 'THURSDAY' 
  | 'FRIDAY' 
  | 'SATURDAY' 
  | 'SUNDAY';

export interface User {
  name: string;
  roles: string[];
}