import { useState, useEffect } from 'react';

export interface BasketItem {
  dishId: string;
  dishName: string;
  quantity: number;
  pricePerItem: number;
  restaurantId: string;
  isAvailable?: boolean;
}

let basketListeners: (() => void)[] = [];

function getBasketFromStorage(): BasketItem[] {
  const saved = localStorage.getItem('basket');
  return saved ? JSON.parse(saved) : [];
}

function setBasketInStorage(items: BasketItem[]) {
  localStorage.setItem('basket', JSON.stringify(items));
  basketListeners.forEach(listener => listener());
}

export function useBasket() {
  const [items, setItems] = useState<BasketItem[]>(getBasketFromStorage);

  useEffect(() => {
    const listener = () => {
      setItems(getBasketFromStorage());
    };
    basketListeners.push(listener);

    return () => {
      basketListeners = basketListeners.filter(l => l !== listener);
    };
  }, []);

  const currentRestaurantId = items.length > 0 ? items[0].restaurantId : null;

  const addItem = (
    dishId: string, 
    dishName: string, 
    pricePerItem: number, 
    restaurantId: string
  ): { success: boolean; error?: string } => {
    const currentItems = getBasketFromStorage();
    
    if (currentItems.length > 0 && currentItems[0].restaurantId !== restaurantId) {
      return {
        success: false,
        error: 'You have items from another restaurant in your basket. Please clear your basket first.',
      };
    }

    const existing = currentItems.find(item => item.dishId === dishId);
    
    const newItems = existing
      ? currentItems.map(item =>
          item.dishId === dishId
            ? { ...item, quantity: item.quantity + 1, isAvailable: true }
            : item
        )
      : [...currentItems, { dishId, dishName, quantity: 1, pricePerItem, restaurantId, isAvailable: true }];
    
    setBasketInStorage(newItems);
    return { success: true };
  };

  const removeItem = (dishId: string) => {
    const currentItems = getBasketFromStorage();
    const newItems = currentItems.filter(item => item.dishId !== dishId);
    setBasketInStorage(newItems);
  };

  const updateQuantity = (dishId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(dishId);
      return;
    }
    const currentItems = getBasketFromStorage();
    const newItems = currentItems.map(item =>
      item.dishId === dishId ? { ...item, quantity } : item
    );
    setBasketInStorage(newItems);
  };

  const updateItemAvailability = (dishId: string, isAvailable: boolean) => {
    const currentItems = getBasketFromStorage();
    const newItems = currentItems.map(item =>
      item.dishId === dishId ? { ...item, isAvailable } : item
    );
    setBasketInStorage(newItems);
  };

  const clearBasket = () => {
    setBasketInStorage([]);
  };

  const total = items
    .filter(item => item.isAvailable !== false)
    .reduce((sum, item) => sum + item.pricePerItem * item.quantity, 0);

  const hasUnavailableItems = items.some(item => item.isAvailable === false);
  const canCheckout = items.length > 0 && !hasUnavailableItems;

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    updateItemAvailability,
    clearBasket,
    total,
    currentRestaurantId,
    hasUnavailableItems,
    canCheckout,
  };
}