import AdminContentHeader from '../AdminContentHeader/AdminContentHeader'
import AdminApproveRejectModal from '../AdminApproveRejectModal/AdminApproveRejectModal.jsx'
import AdminTableSellerApplication from '../AdminTableSellerApplication/AdminTableSellerApplication.jsx'
import AdminViewApplicationInfoModal from '../AdminViewApplicationInfoModal/AdminViewApplicationInfoModal.jsx'
import { act, useState } from 'react'
import { Toaster } from 'react-hot-toast'
import './SellerApplicationAdmin.css'

export default function SellerApplicationAdmin(){
    const [isModalOpen , setIsModalOpen] = useState(false);
    const [isViewModalOpen , setViewModalOpen] = useState(false); 
    const [applicationId , setApplicationId] = useState(null);
    const [reloadKey , setReloadKey] = useState(0);
    const [action , setAction] = useState(null);

    const handleApproveBtn = () => {
        setIsModalOpen(false);
        setReloadKey((prev) => prev + 1);
        setAction(null);
    }

    const handleViewSwitching = (action) => {
        setViewModalOpen(false);
        setAction(action);
        setIsModalOpen(true);
    }

    const handleAction = (id , key) => {
        setAction(key);

        if(key === "view"){ setViewModalOpen(true); }
        else { setIsModalOpen(true); }

        setApplicationId(id);
    }
 
    return(
        <div className="seller-application-admin-container">
            <Toaster />
            <AdminContentHeader />
            <AdminApproveRejectModal 
                                isOpen={isModalOpen} 
                                id={applicationId}
                                onClose={() => {setIsModalOpen(false)}}
                                onSuccess={handleApproveBtn}
                                action={action}
            />
            <AdminViewApplicationInfoModal 
                                        isAdminViewOpen={isViewModalOpen}
                                        onClose={() => {setViewModalOpen(false)}}
                                        id={applicationId}
                                        onclick={handleViewSwitching}
            />
            <section className="seller-application-hero">
                <AdminTableSellerApplication 
                                            onOpen={handleAction} 
                                            reloadKey={reloadKey}
                />
            </section>
        </div> 
    );
}