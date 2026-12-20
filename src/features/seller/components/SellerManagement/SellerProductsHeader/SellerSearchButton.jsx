import { IconSearch } from '@tabler/icons-react';
import './SellerProductsHeader.css'

export default function SellerSearchButton({ className = '' }){
    return(
        <div className={`right-inner-container seller-search-button ${className}`}>
            <IconSearch stroke={1.95} size={22} className='svg-icon-mng-right-header' />
        </div>
    );
}
