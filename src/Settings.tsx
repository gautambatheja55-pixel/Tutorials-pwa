import './Settings.css';
import {Bell,Palette,ShieldCheck,Info,UserRound,LogOut,ChevronRight} from 'lucide-react';
import { supabase } from './supabase';

function Settings(){

      async function handleLogout(){
        const {error} = await supabase.auth.signOut();
        if (error){
            alert(error.message);
            return;
        }
    }
    
    return (
        <div className='settings-screen'>
            <div className='settings-heading'>
                <h1>Settings</h1>
                <p>Manage your account and app preferences</p>
            </div>
            <div className='settings-section'>
                <span className='settings-section-label'>ACCOUNT</span>
                <div className='settings-option'>
                    <div className='settings-icon'>
                        <UserRound/>
                    </div>
                    <div className='settings-option-info'>
                        <h3>Teacher Profile</h3>
                        <p>Manage your personal informations</p>
                    </div>
                    <ChevronRight/>
                
                </div>
            </div>
            <div className='settings-section'>
                <span className='settings-section-label'>APP PREFERENCES</span>
                <div className='settings-option'>
                    <div className='settings-icon'>
                        <Bell/>
                    </div>
                    <div className='settings-option-info'>
                        <h3>Notifications</h3>
                        <p>Manage notifications preferences</p>
                    </div>
                    <ChevronRight/>
                </div>
                <div className='settings-option'>
                    <div className='settings-icon'>
                        <Palette/>
                    </div>
                    <div className='settings-option-info'>
                        <h3>Appearance</h3>
                        <p>Theme and display references</p>
                    </div>
                    <ChevronRight/>
                </div>
                <div className='settings-option'>
                    <div className='settings-icon'>
                        <ShieldCheck/>
                    </div>
                    <div className='settings-option-info'>
                        <h3>Privacy and account security</h3>
                        <p>Password & security</p>
                    </div>
                    <ChevronRight />

                </div>
            </div>

            <div className='settings-screen'>
                <span className='settings-section-label'>ABOUT</span>
                <div className='settings-option'>
                    <div className='settings-icon'>
                        <Info/>
                    </div>
                    <div className='settings-option-info'>
                        <h3>About Tutorial</h3>
                        <p>App information and version</p>
                    </div>
                    <ChevronRight/>
                </div>
            </div>
            <button className='logout-button' onClick={handleLogout}>
                <LogOut/>
                <span>Log Out</span>
                <ChevronRight/>
            </button>
            <p className='settings-version'>TUTORIALS - VERSION 1.0</p>
        </div>
    );
}

export default Settings;