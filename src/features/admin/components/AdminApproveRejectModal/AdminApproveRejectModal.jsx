import { useEffect, useState } from 'react';
import { viewSellerById , approveApplication , rejectApplication } from '../../../../api/admin';
import { IconFileLike , IconFileDislike } from '@tabler/icons-react';
import { formatInitial } from '../../../../utils/helper'
import './AdminApproveRejectModal.css'
import toast from 'react-hot-toast';


const ACTION_CONFIG = {
    approve:{
        icon: IconFileLike,
        title: "Approve",
        message: "This shop will be able to list products on Vendora, and the account will become a seller account.",
        button:"Approve",  
        api: approveApplication,
        success: "Successfully promoted to seller!",
        tone: "approve"
    },

    reject:{
        icon: IconFileDislike,
        title: "Reject",
        message: "This seller application will be rejected. The applicant will be notified and can submit a new application later.",
        button:"Reject",
        api: rejectApplication,
        success: "Application rejected.",
        tone:"reject"
    }
}

export default function AdminApprovalModal({isOpen , onClose , id , onSuccess , action}){

    const [data , setData] = useState({});
    const [busyId , setBusyId] = useState(null);

    // this will be use later on when i setup the loading and error design
    const [error , setError] = useState("");
    const [isLoading , setIsLoading] = useState(false);

    const config = ACTION_CONFIG[action];


    useEffect(() => {
        if(!id) return;
        
        let ignore = false;
        setIsLoading(true);

        viewSellerById({id})
         .then((response) => {
            if(!ignore){
                setData(response?.data);
                setBusyId(response?.data?.id);
            }
         }).catch((err) => {
            if(!ignore) setError(err.response?.data?.message || "Could not load content.");
         }).finally(() => {
            setIsLoading(false);
         });

         return(() => {
            ignore = true;
         });

    }, [id]);

    if (!config) return null;

    const handleOnClickBtn = async (data , action , message) => {
        const appId = data.id;
        setBusyId(appId);

        try { 
            await action({id: appId});
            toast.success(message);
            onSuccess();
        } catch (err) {
            setError(err.response?.data?.message);
        } finally {
            setBusyId(null);
        }
    }

    const approveOrRejection = (data) => {
        handleOnClickBtn(data , config.api , config.success);
    }

    return(
        <div className={`modal-approval-admin-overlay ${isOpen ? "open-modal-approval" : ""}`} onClick={onClose}>
            <div className="modal-approval-admin-content" onClick={(e) => e.stopPropagation()}>
                <div className="inner-modal-admin-approval-container">
                        <div className="modal-admin-approval-header">
                            <div className="modal-admin-approval-inner-container">
                                <div className="left-content-modal-approval-container">
                                    <config.icon stroke={2} size={20} className={`icon-svg ${config.tone}-text`}/>
                                    <h3 className={`admin-seller-business-name ${config.tone}-text`}>{config.title} {data.shopName}?</h3>
                                </div>
                                <span className='exit-admin-approval-modal' onClick={onClose}>X</span>
                            </div>
                            <p className='approval-admin-confirmation-message'>{config.message}</p>
                        </div>
                        <div className="business-name-info-admin-container">
                            <div className={`business-initial ${config.tone}-bg`}>{formatInitial(data.shopName)}</div>
                            <div className="business-info-admin-inner-container">
                                <h4 className={`business-name-info-admin ${config.tone}-text`}>{data.shopName}</h4>
                                <span className='business-email-info-admin'>{data.email}</span>
                            </div>
                        </div>
                        <div className="modal-approval-btn-container">
                            <button className="modal-approval admin-cancel-btn" onClick={() => onClose()}>Cancel</button>
                            <button className={`modal-approval ${config.tone}-btn`} onClick={() => approveOrRejection(data)}>{config.button}</button>
                        </div>
                </div>
            </div>
        </div>
    );
}