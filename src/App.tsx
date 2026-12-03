import './App.css';
import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import {House,Compass,ClipboardList,Trophy,MegaphoneIcon,Settings} from 'lucide-react';
import Students  from './Students';
import SettingsScreen from './Settings';
import Tests from './Tests';

type Screen = 'checking' | 'login' | 'signup' | 'dashboard' | 'student';

function App(){
    const [currentScreen,setCurrentScreen] = useState<Screen>('checking');
    function getScreenFromSession(session: Awaited<ReturnType<typeof supabase.auth.getSession>>['data']['session']): Screen {
      if (!session) return 'login';
      const role= session.user.app_metadata?.role;
      return role === 'student' ? 'student' : 'dashboard';
    }

    useEffect(() => {
      supabase.auth.getSession().then(({data: {session}}) => {
        setCurrentScreen(getScreenFromSession(session));
      });
      const {data: {subscription}} =
        supabase.auth.onAuthStateChange((_event, session) => {
          setCurrentScreen(getScreenFromSession(session));
        });
        return () => subscription.unsubscribe();
    },[]);

    if (currentScreen === 'checking'){
      return <p>Loading Tutorials...</p>
    }

     return (
        <div className='home-screen'>
            <div className='dashboard-welcome'>
                <h1>Welcome</h1>
                <span>Here's what we are upto</span>
            </div>
            <div className='home-sections'>
                    <section className='home-card fees-card'>
                        <div className='card-heading'>
                            <div>
                                <span className='card-label'>FINANCIAL OVERVIEW</span>
                                <h2>Fee Management</h2>
                            </div>
                            <div className="card-icon">₹</div>
                            </div>
                            <div className='fee-amount'>
                                <h3>₹ xxxx</h3>
                                <span>Collected this month</span>
                            </div>
                            <div className='fee-detals'>
                                <div>
                                    <span>Collected: </span>
                                    <span>₹ xxxx</span>
                                </div>
                                <div>
                                    <span>Pending: </span>
                                    <strong>₹ xxx</strong>
                                </div>
                            </div>
                            <button className='card-action'>
                                Manage fees - 
                            </button>
                    </section>

                    <section className='home-card tests-card'>
                        <div className='card-heading'>
                            <div>
                                <span className='card-label'>Classrooom Updates</span>
                                <h2>Test announcements</h2>
                            </div>
                            <div className='card-icon'>
                                <MegaphoneIcon/>
                            </div>
                        </div>
                        <div className='test-details'>
                            <span className='test-tag'>UPCOMING TEST</span>
                            <h3>Maths</h3>
                            <p>Polynomials ,Sunday</p>
                        </div>
                        <button className='card-action'>
                            Manage announcements <span>+</span>
                        </button>
                    </section>

                    <section className='home-card leaderboard-card'>
                        <div className='card-heading'>
                            <div>
                                <span className='card-label'>Competitive</span>
                                <h2>Student Leaderboard</h2>
                            </div>
                         <div className='card-icon'>
                            <Trophy/>
                            </div></div>
                        <button className='card-action'>See who's rizzing -</button>
                    </section>
                
            </div>
        </div>
    )
}

function studentDashboard(){
    const [activeTab,setActiveTab] = useState(0);
    const renderScreen = () => {
        switch (activeTab){
            case 0:
                return <App/>;
            case 1:
                return <Students/>
            case 2:
                return <Tests/>
            case 3:
                return <SettingsScreen/>;
            default:
                return <App/>;
        }
    };
    return (
        <main className='dashboard'>
            <div className='ambient-background'>
                <div className='ambient-blob blob-blue'></div>
                <div className='ambient-blob blob-purple'></div>
            </div>
            <header className='dashboard-header'>
                <div className='brand'>
                    <div className='brand-icon'>T</div>
                    <span>Tutorials</span>
                </div>
            </header>
            <section className='dashboard-content'>
               {renderScreen()}
            </section>
             <nav className='bottom-nav'>
                    <div className='nav-indicator' style={{transform: `translateX(${activeTab * 100}%)`
                    }}/>
                    <button className={`nav-item ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActiveTab(0)}>
                        <House/>
                        <span>Home</span>
                    </button>
                    <button className={`nav-item ${activeTab == 1 ? 'active' : ''}`} onClick={() => setActiveTab(1)}>
                        <ClipboardList/>
                        <span>Tests</span>
                    </button>
                    <button className={`nav-item ${activeTab == 2 ? 'active' : ''}`} onClick={() => setActiveTab(2)}>
                        <Compass/>
                        <span>Discover</span>
                    </button>
                    <button className={`nav-item ${activeTab == 3 ? 'active' : ''}`} onClick={() => setActiveTab(3)}>
                        <Settings/>
                        <span>Settings</span>
                    </button>
                </nav>
        </main>
    );
}

export default studentDashboard;