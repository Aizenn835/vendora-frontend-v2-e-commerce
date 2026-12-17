import { IconLayoutDashboard , IconFilePencil , IconReportAnalytics , IconHeartHandshake , IconSettings , IconLogout } from '@tabler/icons-react';
import logo from '../../../../assets/logo-vendora/logo-mark.svg'
import { adminInfo } from '../../../../api/admin';
import profile from '../../../../assets/admin-images/admin-pfp.jpeg'
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import './SideBar.css'


const navSections = [
    {
        label: "Main",
        items: [
            { logo: IconLayoutDashboard, text: "Overview", path: "/admin/overview" },
        ],
    },
    {
        label: "Marketplace",
        items: [
            { logo: IconFilePencil, text: "Seller applications", path: "/admin/seller-application" },
            { logo: IconReportAnalytics, text: "Sales", path: "/admin/sales" },
            { logo: IconHeartHandshake, text: "Commission", path: "/admin/commission" },
        ],
    },
    {
        label: "System",
        items: [
            { logo: IconSettings, text: "Settings", path: "/admin/settings" },
        ],
    },
];


export default function SideBar({ pendingCount = 0 , onLogout }){

    const [admin , setAdmin] = useState("");
    const [email , setEmail] = useState("");
    const [error , setError] = useState("");
    const [isLoading , setIsLoading] = useState(false);

    const badges = {
        "/admin/seller-application": pendingCount,
    };

    useEffect(() => {
        setIsLoading(true);
        let ignore = false;

        adminInfo()
         .then((response) => {
            if(!ignore) {
                setAdmin(response?.data?.name);
                setEmail(response?.data?.email);
            }
         })
         .catch((err) => {
            if(!ignore) setError(err.response?.data?.message || "Failed to fetch current admin info.");
         })
         .finally(() => {
            setIsLoading(false);
         });
         return (() => {
            ignore = true;
         });
    } , []);


    return(
        <aside className="admin-sidebar-container">
            <div className="admin-sidebar-logo-container">
                <img src={logo} alt="This is the official Vendora logo." className='logo-vendora-sidebar-admin'/>
                <div className="logo-text-container">
                    <h3 className='logo-text'>VENDORA</h3>
                    <span className="admin-text">Admin</span>
                </div>
            </div>

            <nav className="admin-nav" aria-label="Admin navigation">
                {navSections.map((section) => (
                    <div className="admin-nav-section" key={section.label}>
                        <label className="admin-nav-label">{section.label}</label>
                        <ul className="nav-list-admin">
                            {section.items.map((item) => {
                                const badgeCount = badges[item.path] || 0;
                                return (
                                    <li key={item.path}>
                                        <NavLink
                                            to={item.path}
                                            className={({isActive}) => isActive ? "admin-nav-link active-admin-tab" : "admin-nav-link"}>
                                            <item.logo stroke={2} size={19} className='svg-admin-sidebar' />
                                            <span className='admin-nav-text'>{item.text}</span>
                                            {badgeCount > 0 && (
                                                <span className="admin-nav-badge">{badgeCount > 99 ? "99+" : badgeCount}</span>
                                            )}
                                        </NavLink>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>

            <div className="admin-sidebar-footer">
                <div className="pfp-admin-container">
                    <div className="online-pfp-admin-container">
                        <img src={profile} alt="Profile image" className='pfp-image-admin'/>
                        <div className="online-indicator-admin"></div>
                    </div>
                    <div className="pfp-user-info-container">
                        <p className="user-name-admin">{isLoading ? "Loading..." : admin}</p>
                        <span className='user-email-admin'>{email}</span>
                    </div>
                </div>
                <button
                    type="button"
                    className="admin-logout-button"
                    onClick={onLogout}
                    aria-label="Log out"
                    title="Log out">
                    <IconLogout stroke={2} size={18} />
                </button>
            </div>
        </aside>
    );
}