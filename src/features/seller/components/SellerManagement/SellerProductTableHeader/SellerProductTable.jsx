import SellerHeaderTableBtnLayout from './SellerHeaderTableBtnLayout'
import SearchBar from './SearchBar'
import './SellerTableProductHeader.css'

export default function SellerProductTable(){
    return(
       <div className="seller-mng-product-table-container">
          <div className="seller-mng-product-table-header-container">
            <h4 className='table-header-text-seller-mng'>Product List</h4>
            <SellerHeaderTableBtnLayout />
          </div>
          <SearchBar />
       </div> 
    )
}