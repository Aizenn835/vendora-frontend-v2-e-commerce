import { IconLogout } from '@tabler/icons-react';
import SellerProfileStatic from '../../../../../assets/seller-image/seller-profile-static.avif'
import './SellerSideBarFooter.css'

export default function SellerSideBarFooter(){
    return(
        <footer className="sidebar-seller-mng">
            <div className="pfp-seller-mng-container">
                <img src={SellerProfileStatic} alt="This is the seller brand photo." className='pfp-image-seller-mng' />
                <div className="online-indicator-seller-mng"></div>
            </div>
            <div className="pfp-user-info-seller-mng-container">
                <div className="seller-mng-pfp-inner-container">
                    <p className="user-name-seller-mng">Juan Dela Cruz</p>
                    <span className="seller-mng-role">Store Manager</span>
                </div>
                <div className="seller-mng-logout">
                    <IconLogout stroke={2} size={19} className='logout-seller-mng'/>
                </div>
            </div>
        </footer>
    );
}