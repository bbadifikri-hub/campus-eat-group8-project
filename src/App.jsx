import { BrowserRouter, Routes, Route } from "react-router";
import { AuthProvider } from "./context/AuthProvider.jsx";
import { CartProvider } from "./context/CartProvider.jsx";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import HomePage from "./pages/HomePage.jsx";
import VendorPage from "./pages/VendorPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import FavouritesPage from "./features/favourites/FavouritesPage.jsx";
import SeedPage from "./pages/SeedPage.jsx";
import SeedPage2415663 from "./pages/SeedPage2415663.jsx";
import AllergenEditPage from "./features/allergens/AllergenEditPage.jsx";
import EasyOrderingPage from "./features/easy-ordering/EasyOrderingPage.jsx";
import EasyOrderingStyle from "./features/easy-ordering/EasyOrderingStyle.jsx";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <EasyOrderingStyle />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="vendor/:id" element={<VendorPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              {/* Everything inside ProtectedRoute needs a signed-in user */}
              <Route element={<ProtectedRoute />}>
                <Route path="cart" element={<CartPage />} />
                <Route path="orders" element={<OrdersPage />} />
                <Route path="favourites" element={<FavouritesPage />} />
                <Route path="seed" element={<SeedPage />} />
                <Route path="seed-2415663" element={<SeedPage2415663 />} />
                <Route path="allergens" element={<AllergenEditPage />} />
                <Route path="easy-ordering" element={<EasyOrderingPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
