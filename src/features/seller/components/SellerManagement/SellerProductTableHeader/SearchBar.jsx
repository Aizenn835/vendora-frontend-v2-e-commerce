import { IconSearch } from '@tabler/icons-react';
import './SellerTableProductHeader.css'

export default function SearchBar(){
    return(
        <div className="search-table-product-container">
            <IconSearch stroke={2} size={17} className='icon-search-table-product' />
            <input type="text" placeholder='Search Products or Category...' className="search-input-table-product"/>
        </div>
    )
}