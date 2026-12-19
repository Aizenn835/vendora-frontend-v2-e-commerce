import { IconSearch , IconBell } from '@tabler/icons-react';
import './SellerProductsHeader.css'

export default function SellerProductsHeader(){
    return(
        <header className="seller-mng-header-container">
            <div className="seller-mng-header-left-container">
                <h3 className='seller-mng-header-main-text'>Products</h3>
                <p className='seller-mng-header-supporting-text'>Manage and track all your store products here</p>
            </div>
            <div className="seller-mng-header-right-container">
                <div className="right-inner-container">
                    <IconSearch stroke={2} size={17}/>
                </div>
                <div className="right-inner-container">
                    <IconBell stroke={2} size={17}/>
                </div>
                <button className="seller-mng-add-products-btn-container">+ Add Product</button>
            </div>
        </header>
    )
}