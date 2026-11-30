// import './App.css';
import Login from './Login';
import TeacherSignup from './TeacherSignup';
import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import TeacherDashboard from './TeacherDashboard';

function App(){
    const [currentScreen,setCurrentScreen] = useState<'checking' | 'login' | 'signup' | 'dashboard'>('checking');
    useEffect(() => {
      supabase.auth.getSession().then(({data: {session}}) => {
        setCurrentScreen(session ? 'dashboard' : 'login');
      });
      const {data: {subscription}} =
        supabase.auth.onAuthStateChange((_event, session) => {
          setCurrentScreen(session ? 'dashboard' : 'login');
        });
        return () => subscription.unsubscribe();
    },[]);

    if (currentScreen === 'checking'){
      return <p>Loading Tutorials...</p>
    }

    return (
    <>
      {currentScreen === 'login' && (
        <Login onCreateAccount={() => setCurrentScreen('signup')}
        onLoginSuccess={() => setCurrentScreen('dashboard')}
        />
      )}

      {currentScreen === 'signup' && (
        <TeacherSignup onBackToLogin={() => setCurrentScreen('login')}/>
      )}

      {currentScreen === 'signup' && (
        <TeacherSignup onBackToLogin={() => setCurrentScreen('login')}/>

      )}

      {currentScreen ==='dashboard' && (
        <TeacherDashboard/>
      )}
      </>
    );
}

export default App;