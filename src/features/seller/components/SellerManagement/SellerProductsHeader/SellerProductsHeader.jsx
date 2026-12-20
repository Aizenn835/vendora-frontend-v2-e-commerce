import { IconPlus } from '@tabler/icons-react';
import SellerInboxButton from './SellerInboxButton.jsx';
import SellerSearchButton from './SellerSearchButton.jsx';
import './SellerProductsHeader.css'

export default function SellerProductsHeader(){
    return(
        <header className="seller-mng-header-container">
            <div className="seller-mng-header-left-container">
                <h2 className='seller-mng-header-main-text'>Products</h2>
                <p className='seller-mng-header-supporting-text'>Manage and track all your store products here</p>
            </div>
            <div className="seller-mng-header-right-container">
                <SellerSearchButton />
                <SellerInboxButton />
                <button className="seller-mng-add-products-btn-container">
                    <IconPlus stroke={2.50} size={14} className='svg-icon-mng-right-header-plus'/>
                    <span>Add Product</span>
                </button>
            </div>
        </header>
    )
}