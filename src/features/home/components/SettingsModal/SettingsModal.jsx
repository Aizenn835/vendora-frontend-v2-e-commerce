import { IconUserCog , IconShieldCheck , IconProgressHelp , IconSwitchHorizontal , IconLogout} from '@tabler/icons-react';
import { validateToken } from '../../../../utils/Validator';
import './SettingsModal.css'
import { useNavigate } from 'react-router-dom';


const settings = [
    {key : 'accountSettings' , icon : IconUserCog , value : 'Account Settings'},
    {key : 'privacyAndSecurity' , icon : IconShieldCheck , value : 'Privacy & Security'},
    {key : 'helpAndSupport' , icon : IconProgressHelp , value : 'Help & Support'},
    {key : 'switchToseller' , icon : IconSwitchHorizontal , value : 'Switch to seller'},
    {key : 'logOut' , icon : IconLogout , value : 'Log Out'}
];

export default function SettingsModal({isOpen}){

    const navigate = useNavigate();

    // this could be improve by giving each event listener
    const handleLogOut = (key) => {
        if(key !== 'logOut') return;

        const token = localStorage.getItem("Token");
        if(!validateToken()){
            console.log("Invalid log out attempt.");
            return;
        };
        localStorage.removeItem("Token");
        navigate('/login');
    }

    return(
        <div className={`settings-modal-container ${isOpen ? 'settings-open' : ''}`}>
            <ul className="settings-list-container">
                {settings.map((data) => (
                  <li className={`settings-container ${data.key === 'logOut' ? 'logout-setting' : ''}`} 
                                  onClick={() => handleLogOut(data.key)}
                                  key={data.key}>
                    <data.icon stroke={2} size={19}/>
                    <span className=''>{data.value}</span>
                </li>  
                ))}
                {/* <li className="settings-container">
                    <IconUserCog stroke={2} size={19}/>
                    <span className=''>Account Settings</span>
                </li>
                <li className="settings-container">
                    <IconShieldCheck stroke={2} size={19}/>
                    <span>Privacy & Security</span>
                </li>
                <li className="settings-container">
                    <IconProgressHelp stroke={2} size={19}/>
                    <span>Help & Support</span>
                </li>
                <li className="settings-container">
                    <IconSwitchHorizontal stroke={2} size={19}/>
                    <span>Switch to seller</span>
                </li>
                <li className="settings-container logout-setting" onClick={handleLogOut}>
                    <IconLogout stroke={2} size={19}/>
                    <span>Log Out</span>
                </li> */}
            </ul>
        </div>
    );
}