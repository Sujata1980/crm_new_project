// import { BrowserRouter,Routes,Route } from "react-router-dom"
// import MainLayout from "../layouts/MainLayout"
// import CompanyProfileMaster from "../pages/CompanyProfileMaster"
// import RoleMaster from "../pages/RoleMaster"
// import PermissionMatrixMaster from "../pages/PermissionMatrixMaster"
// import UserMaster from "../pages/UserMaster"
// import ProductCategoryMaster from "../pages/ProductCategoryMaster"
// import UnitMaster from "../pages/UnitMaster"
// import LoginPage from "../pages/LoginPage"
// import ForgotPassword from "../pages/ForgotPassword"
// import Dashboard from "../pages/Dashboard"

// const AppRoutes = () => {
//   return (
//     <BrowserRouter>
//         <Routes>
            
//             <Route path="company-profile" element ={<CompanyProfileMaster/>}/>
//             <Route path="role-master" element ={<RoleMaster/>}/>
//             <Route path="permission-master" element ={<PermissionMatrixMaster/>}/>
//             <Route path="user-master" element ={<UserMaster/>}/>
//             <Route path="product-master" element ={<ProductCategoryMaster/>}/>
//             <Route path="unit-master" element ={<UnitMaster/>}/>
//             <Route path="login-page" element ={<LoginPage/>}/>
//             <Route path="dashboard-page" element ={<Dashboard/>}/>

//             {/* <Route path="forgot-password" element ={<ForgotPassword/>}/> */}
            
//         </Routes>
    
    
//     </BrowserRouter>
//   )
// }

// export default AppRoutes


import { BrowserRouter,HashRouter, Routes, Route } from "react-router-dom";


import CompanyProfileMaster from "../pages/CompanyProfileMaster";
import RoleMaster from "../pages/RoleMaster";
import PermissionMatrixMaster from "../pages/PermissionMatrixMaster";
import UserMaster from "../pages/UserMaster";
import ProductCategoryMaster from "../pages/ProductCategoryMaster";
import UnitMaster from "../pages/UnitMaster";
import LoginPage from "../pages/LoginPage";
import Dashboard from "../pages/Dashboard";

import ProtectedRoute from "./ProtectedRoute";
import Unauthorized from "../pages/Unauthorized";

const AppRoutes = () => {
  return (
    <HashRouter>

      <Routes>

        {/* Public Route */}
        <Route
          path="/"
          element={<LoginPage />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard-page"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin",
                "Master_Data",
                "Director",
                "Account"
              ]}
            >
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Company */}
        <Route
          path="/company-profile"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin",
                "Master_Data"
              ]}
            >
              <CompanyProfileMaster />
            </ProtectedRoute>
          }
        />

        {/* User Master */}
        <Route
          path="/user-master"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin"
              ]}
            >
              <UserMaster />
            </ProtectedRoute>
          }
        />

        {/* Permission Master */}
        <Route
          path="/permission-master"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Master_Data"
              ]}
            >
              <PermissionMatrixMaster />
            </ProtectedRoute>
          }
        />

        {/* Role Master */}
        <Route
          path="/role-master"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Master_Data"
              ]}
            >
              <RoleMaster />
            </ProtectedRoute>
          }
        />

        {/* Unit Master */}
        <Route
          path="/unit-master"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Master_Data"
              ]}
            >
              <UnitMaster />
            </ProtectedRoute>
          }
        />

        {/* Product Master */}
        <Route
          path="/product-master"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Director"
              ]}
            >
              <ProductCategoryMaster />
            </ProtectedRoute>
          }
        />

        <Route
        path="/unauthorized"
        element= {<Unauthorized/>} 
        
        />

      </Routes>

    </HashRouter>
  );
};

export default AppRoutes;