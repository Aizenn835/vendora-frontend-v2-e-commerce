import SideBar from './Sidebar/Sidebar.jsx'
import { Outlet } from "react-router-dom"
import { useState } from 'react'
import './SellerManagement.css'

export default function SellerManagement(){
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

    return(
        <div className="seller-management-container">
            <SideBar
                collapsed={sidebarCollapsed}
                onToggle={() => setSidebarCollapsed((collapsed) => !collapsed)}
            />
            <Outlet />
        </div>
    );
}