import type { Coordinates, DishType, FoodTag, Cuisine, OpeningHours } from './models';

export interface CreateRestaurantRequest {
  name: string;
  address: {
    street: string;
    houseNumber: string;
    postalCode: string;
    city: string;
    country: string;
    location: Coordinates;
  };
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