
// Sidebar shows menuItem according to roles

import { useNavigate } from "react-router-dom";

export default function Sidebar() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const roleName = user?.role_name;

  const roleMenus = {

    Admin: [
      { name: "Dashboard", path: "/dashboard-page" },
      { name: "Company", path: "/company-profile" },
      { name: "User Master", path: "/user-master" },
    ],

    Master_Data: [
      { name: "Dashboard", path: "/dashboard-page" },
      { name: "Company", path: "/company-profile" },
      { name: "Permission Master", path: "/permission-master" },
      {name: "Role Master", path: "/role-master" },
      { name: "Unit Master", path: "/unit-master" },
    ],

    Director: [
    { name: "Dashboard", path: "/dashboard-page" },
    { name: "Lead Master", path: "/lead-master" },
    { name: "Customer Master", path: "/customer-master" },
    { name: "Product Master", path: "/product-master" },
    { name: "Reports", path: "/reports" }
  ],


    Account: [
      { name: "Dashboard", path: "/dashboard-page" },
      { name: "Tax", path: "/tax-master" }
    ]

  };

  const menuItems = roleMenus[roleName] || [];

  return (

    <div className="w-40 bg-[#182235] text-white px-4 py-6 min-h-screen">

      {/* Logo */}
      <h3 className="font-bold mb-5">
        SSI CRM
      </h3>

      {/* Logged In User */}

      {/* Menu */}
      <div className="flex flex-col">

        {menuItems.map((item) => (

          <div
            key={item.name}
            className="
              px-5 py-3
              rounded-xl
              cursor-pointer
              text-[10px]
              transition-all
              duration-200
              hover:bg-[#2A3448]
            "
            onClick={() => navigate(item.path)}
          >
            {item.name}
          </div>

        ))}

      </div>

    </div>

  );
}