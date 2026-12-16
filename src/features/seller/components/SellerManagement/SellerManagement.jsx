import SideBar from './Sidebar/Sidebar.jsx'
import { Outlet } from "react-router-dom"
import './SellerManagement.css'

export default function SellerManagement(){
    return(
        <div className="seller-management-container">
            <SideBar />
            <Outlet />
        </div>
    );
}