import { IconLayoutSidebarRight , IconLayoutDashboard , IconPackage , IconShoppingCart , 
       IconUsers , IconMessageCircle , IconSpeakerphone , IconTag , IconPresentationAnalytics ,
       IconUser , IconSettings} from '@tabler/icons-react';
import logo from '../../../../../assets/logo-vendora/logo-mark.svg'
import { NavLink } from 'react-router-dom';
import './Sidebar.css'


const nav = [
    {
       label: "Main",
       items:[
        { logo: IconLayoutDashboard , text: "Dashboard" , path: "/seller-management/dashboard" },
        { logo: IconPackage , text: "Products" , path: "/seller-management/products" },
        { logo: IconShoppingCart , text: "Orders" , path: "/seller-management/orders" },
        { logo: IconUsers , text: "Customers" , path: "/seller-management/customers" },
        { logo: IconMessageCircle , text: "Message" , path: "/seller-management/message" },
        { logo: IconSpeakerphone , text: "Marketing" , path: "/seller-management/marketing" },
        { logo: IconTag , text: "Discount" , path: "/seller-management/discount" },
        { logo: IconPresentationAnalytics , text: "Analytics" , path: "/seller-management/analytics" }
       ],
    },
    {
        label: "Others",
        items:[
            { logo: IconUser , text: "Profile" , path: "/seller-management/seller-profile"},
            { logo: IconSettings , text: "Settings" , path: "/seller-management/settings"}
        ],
    }
    
]

export default function SideBar(){
    return(
        <div className="sidebar-seller-management-container">
            <header className="sidebar-header-seller-management-container">
                <img src={logo} alt="Vendora logo" className='sidebar-seller-mng-img'/>
                <div className="sidebar-seller-mng-logo-text-container">
                    <div className="header-inner-text-container">
                        <h3 className='sidebar-seller-mng-text'>VENDORA</h3>
                        <p className='sidebar-seller-mng-supporting-text'>Seller panel/Saas</p>
                    </div>
                    <div className="close-sidebar-svg">
                        <IconLayoutSidebarRight stroke={2} size={19} className='svg-icon-sidebar-right'/>
                    </div>
                </div>
            </header>

            <nav className="seller-mng-navigation">
                {nav.map((section) => (
                    <div className="seller-mng-section" key={section.label}>
                        <label className='seller-mng-label'>{section.label}</label>
                        <ul className="nav-list-seller-mng">
                            {section.items.map((item) => {
                                return(
                                    <li key={item.path}>
                                        <NavLink 
                                            to={item.path}
                                            className={(isActive) => isActive ? "seller-mng-link active-seller-tab" : "seller-mng-link"}>
                                            <item.logo stroke={2} size={19} className='svg-seller-mng-sidebar-icon'/>
                                            <span className="seller-mng-text">{item.text}</span>
                                        </NavLink>
                                    </li>
                                ); 
                            })}
                        </ul>
                    </div>
                ))}
            </nav>
        </div>
    );
}