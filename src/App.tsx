import { BrowserRouter, Routes, Route } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import CustomerLayout from './layouts/CustomerLayout';
import RestaurantListPage from './pages/customer/RestaurantListPage';
import RestaurantDetailPage from './pages/customer/RestaurantDetailPage';
import CheckoutPage from './pages/customer/CheckoutPage';
import PaymentSuccessPage from './pages/customer/PaymentSuccessPage';
import PaymentCancelPage from './pages/customer/PaymentCancelPage';
import OrderTrackingPage from './pages/customer/OrderTrackingPage';
import OwnerLayout from './layouts/OwnerLayout';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import CreateRestaurantPage from './pages/owner/CreateRestaurantPage';
import ManageDishesPage from './pages/owner/ManageDishesPage';
import ManageOrdersPage from './pages/owner/ManageOrdersPage';
import ManageRestaurantPage from './pages/owner/ManageRestaurantPage';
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
            <Route path="payment-success/:orderId" element={<PaymentSuccessPage />} />
            <Route path="payment-cancel" element={<PaymentCancelPage />} />
            <Route path="orders/:orderId/track" element={<OrderTrackingPage />} />
          </Route>
          
          <Route path="/owner" element={<ProtectedRoute><OwnerLayout /></ProtectedRoute>}>
            <Route index element={<OwnerDashboard />} />
            <Route path="restaurant/create" element={<CreateRestaurantPage />} />
            <Route path="restaurant" element={<ManageRestaurantPage />} />
            <Route path="dishes" element={<ManageDishesPage />} />
            <Route path="orders" element={<ManageOrdersPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SecurityContextProvider>
  );
}

export default App;
