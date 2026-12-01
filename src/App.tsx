// import './App.css';
import Login from './Login';
import TeacherSignup from './TeacherSignup';
import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import TeacherDashboard from './TeacherDashboard';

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
    <>
      {currentScreen === 'login' && (
        <Login onCreateAccount={() => setCurrentScreen('signup')}
        onLoginSuccess={() => setCurrentScreen('dashboard')}
        />
      )}

      {currentScreen === 'signup' && (
        <TeacherSignup onBackToLogin={() => setCurrentScreen('login')}/>
      )}

      {currentScreen ==='dashboard' && (
        <TeacherDashboard/>
      )}

      {currentScreen === 'student' && (
        <main>
          <h1>Student Login Successful</h1>
          <p>Your student account is authenticated</p>
          <button onClick={() => supabase.auth.signOut()}>
            Logout
          </button>
        </main>
      )}
      </>
    );
}

export default App;