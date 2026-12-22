import { IconDownload , IconPlus , IconChevronDown , IconSwitchVertical , IconFilter2} from '@tabler/icons-react';
import './SellerTableProductHeader.css'

const layout = [
    {value: "Export CSV" , icon: IconDownload},
    {value: "Saved Views" , icon: IconPlus} , 
    {value: "Added Date" , icon: IconChevronDown},
    {value: "Product Status" , icon: IconChevronDown},
    {value: "Category" , icon: IconChevronDown},
    {value: "Sorting" , icon: IconSwitchVertical},
    {value: "Filters" , icon: IconFilter2}
];

export default function SellerHeaderTableBtnLayout(){
    return(
      <div className="seller-mgn-btn-container">
        {layout.map((btn) => (
            <button className="seller-mng-btn-inner-container" key={btn.value}>
                <p className='seller-mng-btn-text'>{btn.value}</p>
                <btn.icon stroke={1.8} size={17} className='btn-seller-mng-icon' />
           </button>
        ))}
      </div>
    )
}