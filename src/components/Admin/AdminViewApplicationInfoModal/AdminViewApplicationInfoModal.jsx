import SellerBadge from '../../shared/SellerBadge/SellerBadge';
import './AdminViewApplicationInfoModal.css'


export default function AdminViewApplicationInfoModal({action}){

    const contacts = [
        { name: 'EMAIL' , value: 'techhaven@gmail.com' },
        { name: 'PHONE' , value: '091924162576' },
        { name: 'WEBSITE' , value: 'http://techhaven.com' }
    ];

    const aboutYourShop = [
        { name: 'CATEGORY' , value: 'Electronics'},
        { name: 'DESCRIPTION' , value: 'Gadgets, accessories, and computer peripherals at fair prices.'}
    ];

    return(
        <div className="modal-view-app-info-container">
            <div className="inner-modal-view-app-info-container">
                <div className="modal-view-admin-header-container">
                    <div className="view-business-initial-modal-container">TH</div>
                    <div className="view-business-name-container">
                        <div className="view-business-name-exit-container-view-modal">
                            <h4 className='view-business-name-text'>Tech Haven</h4>
                            <span className='view-modal-exit'>X</span>
                        </div>
                        <div className="seller-badge-view-container">
                            <SellerBadge badge={"PENDING"} hasSubClass={true}/>
                            <span className='view-date-applied-text'>Applied Nov 24, 2020</span>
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
                        <div className="grid-view-inner-container">
                            <p className='view-info-about-admin-text'>CATEGORY</p>
                            <p className='view-info-about-admin-value'>ELECTRONICS</p>
                        </div>  
                    </div>
                </section>
            </div>
        </div>
    );
}