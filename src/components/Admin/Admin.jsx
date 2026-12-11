import SideBar from './SideBar/SideBar';
import SettingsModal from './SettingsModal/SettingsModal';
import AdminContentHeader from './AdminContentHeader/AdminContentHeader';
import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import './Admin.css'
export default function Admin(){

    const [isSettingsOpen , setIsSettingsOpen] = useState(false);

    return(
        <div className="admin-container">
            <SideBar />
            <main className='main-content-admin'>
                <AdminContentHeader onClickSettings={() => setIsSettingsOpen(!isSettingsOpen)}/>
                <SettingsModal isOpen={isSettingsOpen}/>
                <Outlet />
            </main>
        </div>
    );
}