import SellerBadge from '../../shared/SellerBadge/SellerBadge';
import './AdminViewApplicationInfoModal.css'

const buttons = [
    {key:'CLOSE' , value:'Close'} , 
    {key:'REJECT' , value:'Reject'} ,
    {key:'APPROVE' , value:'Approve'}
];

export default function AdminViewApplicationInfoModal({action}){

    const contacts = [
        { name: 'EMAIL' , value: 'techhaven@gmail.com' },
        { name: 'PHONE' , value: '091924162576' },
        { name: 'WEBSITE' , value: 'http://techhaven.com' }
    ];

    const aboutYourShop = [
        { name: 'CATEGORY' , value: 'Electronics'},
        { name: 'DESCRIPTION' , value: "Discover reliable tech built for work, home, and life on the go. From wireless audio and portable chargers to smart home essentials and desk upgrades, every item in our Electronics collection is tested for durability, everyday ease of use, and long-term value. Whether you are setting up a productive workspace or replacing a daily staple, you will find straightforward gear without the clutter."}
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
                        {aboutYourShop.map((key) =>
                            <div className="grid-view-inner-container">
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
                        <button className={`view-modal-btn view-btn-${data.key.toLowerCase()}`} key={data.key}>{data.value}</button>)
                    }
                </footer>
            </div>  
        </div>
    );
}