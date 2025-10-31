import type { Coordinates, DishType, FoodTag, Cuisine, OpeningHours } from './models';

export interface CreateRestaurantRequest {
  ownerIdString: string;
  name: string;
  street: string;
  number: string;
  postalCode: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  contactEmail: string;
  pictureUrls: string[];
  cuisine: Cuisine;
  defaultPreparationTimeMinutes: number;
  openingHours: Record<string, OpeningHours>;
}

export interface CreateDishRequest {
  name: string;
  description: string;
  pictureUrl: string;
  type: DishType;
  price: number;
  foodTags: FoodTag[];
}

export interface UpdateDishRequest {
  name: string;
  description: string;
  pictureUrl: string;
  type: DishType;
  price: number;
  foodTags: FoodTag[];
}

export interface PlaceOrderRequest {
  restaurantId: string;
  customerName: string;
  customerEmail: string;
  deliveryStreet: string;
  deliveryNumber: string;
  deliveryPostalCode: string;
  deliveryCity: string;
  deliveryCountry: string;
  deliveryLatitude: number;
  deliveryLongitude: number;
  items: {
    dishId: string;
    quantity: number;
  }[];
}

export interface OrderIdResponse {
  orderId: string;
}

export interface ScheduleDishPublishRequest {
  dishIdsToPublish: string[];
  dishIdsToUnpublish: string[];
  scheduledTime: string;
}

export interface BulkPublishResponse {
  publishedCount: number;
  message: string;
}

export interface PaymentSessionResponse {
  orderId: string;
  sessionId: string;
  checkoutUrl: string;
}