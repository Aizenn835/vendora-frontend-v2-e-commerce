import SellerBadge from '../../shared/SellerBadge/SellerBadge'
import { formatInitial , enumChecker } from '../../../utils/helper'
import { viewSellerById } from '../../../api/admin'
import { useState , useEffect , Fragment } from 'react'
import './AdminViewApplicationInfoModal.css'

const buttons = [
    {key:'CLOSE' , value:'Close'} , 
    {key:'REJECT' , value:'Reject'} ,
    {key:'APPROVE' , value:'Approve'}
];

const contact = [
    { name: 'EMAIL' , value: 'techhaven@gmail.com' },
    { name: 'PHONE' , value: '091924162576' },
    { name: 'WEBSITE' , value: 'http://techhaven.com' }
];

const aboutYourShop = [
    { name: 'CATEGORY' , value: 'Electronics'},
    { name: 'DESCRIPTION' , value: "Discover reliable tech built for work, home, and life on the go. From wireless audio and portable chargers to smart home essentials and desk upgrades, every item in our Electronics collection is tested for durability, everyday ease of use, and long-term value. Whether you are setting up a productive workspace or replacing a daily staple, you will find straightforward gear without the clutter."}
];

const formatDate = (value) => {
    return new Date(value).toLocaleDateString("en-PH" , { year: "numeric" , month: "short" , day: "numeric"});
}

export default function AdminViewApplicationInfoModal({ isAdminViewOpen , onClose , id }){

    const [businessInfo, setBusinessInfo] = useState({
        shopName: "",
        status: "PENDING",
        createdAt: "",
    });
    const [contacts , setContacts] = useState(contact);
    const [shop , setShop] = useState(aboutYourShop);

    // this will be use later on when i setup the loading and error design
    const [isLoading , setIsLoading] = useState(false);
    const [error , setError] = useState("");

    const handleCloseBtn = () => {
        if (buttons.some((data) => data.key.includes("CLOSE"))) {
            onClose();
        }
    };

    useEffect(() => {
        if(!id) return;
        let ignore = false;
        setIsLoading(true);

        viewSellerById({id})
            .then((response) => {
                if(!ignore) {
                    const data = response?.data;
                    const name = response?.data?.shopName;
                    const sellerCategory = enumChecker(data?.sellerCategory);
                    setContacts((prev) => 
                        prev.map((contact) => {
                            if(contact.name === 'EMAIL') return {...contact , value: data?.email}
                            if(contact.name === 'PHONE') return {...contact , value: data?.phoneNumber}
                            if(contact.name === 'WEBSITE') return {...contact , value: data?.websiteLink}
                            return contact;
                        })
                    );
                    setShop((prev) => 
                        prev.map((info) => {
                            if(info.name === 'CATEGORY') return {...info, value: sellerCategory}
                            if(info.name === 'DESCRIPTION') return {...info , value: data?.description}
                            return info;
                        })
                    );
                    setBusinessInfo({
                        shopName: response?.data?.shopName || "",
                        status: response?.data?.sellerStatus || "PENDING",
                        createdAt: response?.data?.createdAt || "",
                    });
                }
            }).catch((err) => {
                const message = err.response?.data?.message || "Could not load content.";
                setError(message);
            }).finally(() => {
                setIsLoading(false);
            })

            return(() => {
                ignore = true;
            });
    } , [id]);


    return(
        <div className={`modal-view-app-info-container ${isAdminViewOpen ? 'open-modal-view' : ''}`} onClick={() => onClose()}>
            <div className="inner-modal-view-app-info-container" onClick={(e) =>  e.stopPropagation()}>
                <div className="modal-view-admin-header-container">
                    <div className="view-business-initial-modal-container">{formatInitial(businessInfo.shopName)}</div>
                    <div className="view-business-name-container">
                        <div className="view-business-name-exit-container-view-modal">
                            <h4 className='view-business-name-text'>{businessInfo.shopName}</h4>
                            <span className='view-modal-exit' onClick={() => onClose()}>X</span>
                        </div>
                        <div className="seller-badge-view-container">
                            <SellerBadge badge={businessInfo.status} hasSubClass={true}/>
                            <span className='view-date-applied-text'>Applied {formatDate(businessInfo.createdAt)}</span>
                        </div>
                    </div>
                </div>
                <section className="view-modal-admin-container">
                    <p className="contact-info-text-container">CONTACT</p>
                    <div className="grid-view-contact-info-container">
                        {contacts.map((key) =>
                            <div className="grid-view-inner-container" key={key.name}>
                                <p className='view-info-contact-admin-text'>{key.name}</p>
                                <p className='view-info-contact-admin-value'>{key.value}</p>
                            </div>
                        )}
                    </div>
                    <p className="about-info-text-container">ABOUT THE SHOP</p>
                    <div className="grid-view-about-info-container">
                        {shop.map((key) =>
                            <div className="grid-view-inner-container" key={key.name}>
                                <p className={`view-info-about-admin-text`}>{key.name}</p>
                                <p className={`view-info-about-admin-value ${key.name === 'CATEGORY' ? 
                                                                             'category-bg' : 
                                                                             'description-bg'}`}>
                                {key.value}</p>
                            </div>   
                        )}
                    </div>
                </section>
                <footer className="view-modal-admin-btns-container">
                    {buttons.map((data) => 
                        <button className={`view-modal-btn view-btn-${data.key.toLowerCase()}`} 
                                key={data.key}
                                onClick={handleCloseBtn}>
                            {data.value}
                        </button>)
                    }
                </footer>
            </div>  
        </div>
    );
}