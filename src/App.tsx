import { BrowserRouter, Routes, Route } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import CustomerLayout from './layouts/CustomerLayout';
import RestaurantListPage from './pages/customer/RestaurantListPage';
import RestaurantDetailPage from './pages/customer/RestaurantDetailPage';
import CheckoutPage from './pages/customer/CheckoutPage';
import OrderTrackingPage from './pages/customer/OrderTrackingPage';
import OwnerLayout from './layouts/OwnerLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import SecurityContextProvider from "./context/SecurityContextProvider"

function App() {
  return (
    <SecurityContextProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          
          <Route path="/customer" element={<CustomerLayout />}>
            <Route index element={<RestaurantListPage />} />
            <Route path="restaurants/:restaurantId" element={<RestaurantDetailPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="orders/:orderId/track" element={<OrderTrackingPage />} />
          </Route>
          
          <Route path="/owner" element={<ProtectedRoute><OwnerLayout /></ProtectedRoute>}>
          </Route>
        </Routes>
      </BrowserRouter>
    </SecurityContextProvider>
  );
}

export default App;
