import { IconInbox } from '@tabler/icons-react';
import './SellerProductsHeader.css'

export default function SellerInboxButton({ className = '' }){
    return(
        <div className={`right-inner-container inbox-count-container-seller-mng ${className}`}>
            <IconInbox stroke={2} size={23} className='svg-icon-mng-right-header' />
            <div className="inbox-seller-mng-count">99</div>
        </div>
    );
}
