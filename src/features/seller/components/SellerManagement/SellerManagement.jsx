import SideBar from './Sidebar/Sidebar.jsx'
import { Outlet, useLocation } from "react-router-dom"
import { useState } from 'react'
import { IconMenu2 } from '@tabler/icons-react'
import SellerInboxButton from './SellerProductsHeader/SellerInboxButton.jsx'
import SellerSearchButton from './SellerProductsHeader/SellerSearchButton.jsx'
import './SellerManagement.css'

export default function SellerManagement(){
    const location = useLocation()
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const routeName = location.pathname.split('/').filter(Boolean).pop() || 'seller'
    const mobilePageTitle = routeName
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')

    return(
        <div className="seller-management-container">
            <header className="seller-mobile-header">
                <div className="seller-mobile-header-left">
                    <button
                        type="button"
                        className="seller-mobile-menu-button"
                        aria-label={mobileMenuOpen ? 'Close seller navigation' : 'Open seller navigation'}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="seller-management-sidebar"
                        onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                    >
                        <IconMenu2 stroke={2} size={22} />
                    </button>
                    <span>{mobilePageTitle}</span>
                </div>
                {routeName === 'products' && (
                    <div className="seller-mobile-header-actions">
                        <SellerSearchButton className="seller-mobile-search-button" />
                        <SellerInboxButton className="seller-mobile-inbox" />
                    </div>
                )}
            </header>
            <SideBar
                collapsed={sidebarCollapsed}
                onToggle={() => setSidebarCollapsed((collapsed) => !collapsed)}
                mobileOpen={mobileMenuOpen}
                onMobileClose={() => setMobileMenuOpen(false)}
            />
            {mobileMenuOpen && (
                <button
                    type="button"
                    className="seller-mobile-nav-overlay"
                    aria-label="Close seller navigation"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}
            <main className="seller-management-content">
                <Outlet />
            </main>
        </div>
    );
}