import { Routes , Route , BrowserRouter } from "react-router-dom"
import Authentication from './features/auth/pages/Authentication'
import SellerApprovePage from "./features/seller/pages/SellerApprovePage"
import Seller from "./features/seller/pages/SellerPage"
import OAuthCallback from "./features/auth/components/OAuthCallBack"
import Home from './features/home/pages/HomePage'
import { RoleRoute } from './routes/RoleRoute.jsx'
import Overview from './features/admin/components/Overview/Overview.jsx'
import SellerApplicationAdmin from './features/admin/components/SellerApplicationAdmin/SellerApplicationAdmin.jsx'
import Admin from "./features/admin/pages/AdminPage.jsx"
import Sales from "./features/admin/components/Sales/Sales.jsx"
import Commission from "./features/admin/components/Commision/Commision.jsx"
import SellerManagementPage from "./features/seller/pages/SellerManagementPage.jsx"
import SettingsAdmin from "./features/admin/components/SettingsAdmin/SettingsAdmin.jsx"
import SellerCustomers from "./features/seller/components/SellerManagement/SellerCustomersLayout/SellerCustomers.jsx"
import SellerProductsLayout from "./features/seller/components/SellerManagement/SellerProductsLayout/SellerProducts.jsx"
import { Navigate } from "react-router-dom"


function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path='oauth/callback' element={<OAuthCallback />}></Route>
          <Route path="login" element={<Authentication />}></Route>
          <Route path="/" element={<Home />}></Route>
          <Route path="seller" element={<Seller/>}></Route>
          <Route path="seller-status" element={<SellerApprovePage />}></Route>
          <Route element={<RoleRoute allowed={"ADMIN"}/>}>
            <Route path="admin" element={<Admin />}>
              <Route index element={<Navigate to="overview" replace />} />
              <Route path="overview" element={<Overview />}></Route>
              <Route path="seller-application" element={<SellerApplicationAdmin />}/>
              <Route path="sales" element={<Sales />}></Route>
              <Route path="commission" element={<Commission />}></Route>
              <Route path="settings" element={<SettingsAdmin />}></Route>
            </Route>
          </Route>  
          <Route element={<RoleRoute allowed={"SELLER"}/>}>
              <Route path="seller-management" element={<SellerManagementPage />}>
                <Route index element={<Navigate to={"products"} replace />}></Route>
                <Route path="customers" element={<SellerCustomers />}/>
                <Route path="products" element={<SellerProductsLayout />}></Route>
              </Route>
          </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
