import './TeacherDashboard.css';
import {House,Users,UserRound,Settings} from 'lucide-react';
import { useState } from 'react';

function TeacherDashboard(){
    const [activeTab,setActiveTab] = useState(0);
    return (
        <main className='dashboard'>
            <header className='dashboard-header'>
                <div className='brand'>
                    <div className='brand-icon'>T</div>
                    <span>Tutorials</span>
                </div>
            </header>
            <section className='dashboard-content'>
               
                <div className='dashboard-welcome'>
                    <p>Teacher Dashboard</p>
                    <h1>Good Morning! if its morning :)</h1>
                    <span>Here's what's happening in your classroom: </span>
                </div>
            </section>
             <nav className='bottom-nav'>
                    <div className='nav-indicator' style={{transform: `translateX(${activeTab * 100}%)`
                    }}/>
                    <button className={`nav-item ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActiveTab(0)}>
                        <House/>
                        <span>Home</span>
                    </button>
                    <button className={`nav-item ${activeTab == 1 ? 'active' : ''}`} onClick={() => setActiveTab(1)}>
                        <Users/>
                        <span>Students</span>
                    </button>
                    <button className={`nav-item ${activeTab == 2 ? 'active' : ''}`} onClick={() => setActiveTab(2)}>
                        <UserRound/>
                        <span>Profile</span>
                    </button>
                    <button className={`nav-item ${activeTab == 3 ? 'active' : ''}`} onClick={() => setActiveTab(3)}>
                        <Settings/>
                        <span>Settings</span>
                    </button>
                </nav>
        </main>
    )
}

export default TeacherDashboard;