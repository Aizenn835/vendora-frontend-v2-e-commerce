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
                <p className="user-name-seller-mng">Juan Dela Cruz</p>
                <span className="seller-mng-role">Store Manager</span>
            </div>
        </footer>
    );
}