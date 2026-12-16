import './ViewModalButtons.css'

const buttons = [
    {key:'CLOSE' , value:'Close'} , 
    {key:'REJECT' , value:'Reject'} ,
    {key:'APPROVE' , value:'Approve'}
];
export default function ViewModalButtons({text , click}){
    return(
        <button className={`view-modal-btn view-btn-${text.toLowerCase()}`}        
                onClick={click}> 
            {text}
        </button>  
    )
}