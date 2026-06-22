import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AppLayout } from './components/layout/AppLayout';
import { Login } from './pages/Login';
import { ForgotPassword } from './pages/ForgotPassword';
import { Profile } from './pages/Profile';
import { Dashboard } from './pages/Dashboard';
import { Warehouse } from './pages/Warehouse';
import { WarehouseMovements } from './pages/WarehouseMovements';
import { Products } from './pages/Products';
import { Orders } from './pages/Orders';
import { OrderDetail } from './pages/OrderDetail';
import { Customers } from './pages/Customers';
import { Invoicing } from './pages/Invoicing';
import { Statistics } from './pages/Statistics';
import { Team } from './pages/Team';
import { Marketing } from './pages/Marketing';
import { Banners } from './pages/Banners';
import { Shipping } from './pages/Shipping';
import { Activity } from './pages/Activity';
import { Settings } from './pages/Settings';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/zabudnute-heslo" element={<ForgotPassword />} />
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/produkty" element={<Products />} />
                <Route path="/sklad" element={<Warehouse />} />
                <Route path="/sklad/pohyby" element={<WarehouseMovements />} />
                <Route path="/sklad/:categoryId" element={<Warehouse />} />
                <Route path="/objednavky" element={<Orders />} />
                <Route path="/objednavky/:id" element={<OrderDetail />} />
                <Route path="/zakaznici" element={<Customers />} />
                <Route path="/fakturacia" element={<Invoicing />} />
                <Route path="/statistiky" element={<Statistics />} />
                <Route path="/marketing" element={<Marketing />} />
                <Route path="/bannery" element={<Banners />} />
                <Route path="/doprava" element={<Shipping />} />
                <Route path="/tim" element={<Team />} />
                <Route path="/aktivita" element={<Activity />} />
                <Route path="/nastavenia" element={<Settings />} />
                <Route path="/profil" element={<Profile />} />
              </Route>
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
