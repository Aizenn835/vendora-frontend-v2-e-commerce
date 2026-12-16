import { IconSettings , IconUserKey , IconLogs , IconLogout } from '@tabler/icons-react';
import './SettingsModal.css'

const settings = [
    {key: 'accountSettins' , icon: IconSettings , value : 'Account Settings'},
    {key: 'teamAndPermissions' , icon: IconUserKey , value : 'Team & Permission'},
    {key: 'auditLogs' , icon: IconLogs , value : 'Audit Logs'},
    {key: 'logOut' ,  icon: IconLogout , value: 'Log Out'}
];

export default function SettingsModal({isOpen}){
    return(
        <div className={`settings-modal-admin ${isOpen ? 'settings-open-admin' : ''}`}>
            <ul className="settings-list-admin">
                {settings.map((data) => 
                   <li className={`settings-container-admin ${data.key === 'logOut' ? 'logout-btn-admin' : ''}`} key={data.key}>
                     <data.icon stroke={2} size={20} />
                     <span>{data.value}</span>
                   </li>
                )}
            </ul>
        </div>
    );
}