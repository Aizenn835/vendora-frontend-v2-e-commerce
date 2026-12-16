import logo from '../../../../../assets/logo-vendora/logo-mark.svg'
import './Sidebar.css'

export default function SideBar(){
    return(
        <div className="sidebar-seller-management-container">
            <header className="sidebar-header-seller-management-container">
                <img src={logo} alt="Vendora logo" className='sidebar-seller-mng-img'/>
                <div className="sidebar-seller-mng-logo-text-container">
                    <h3 className='sidebar-seller-mng-text'>Vendora</h3>
                    <p className='sidebar-seller-mng-supporting-text'>Seller panel/Saas</p>
                </div>
            </header>
        </div>
    );
}