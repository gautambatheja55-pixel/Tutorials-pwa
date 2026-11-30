// import './App.css';
// import TeacherDashboard from "./TeacherDashboard";
import Login from './Login';
import TeacherSignup from './TeacherSignup';
import { useState } from 'react';

function App(){
    const [currentScreen,setCurrentScreen] = useState<'login' | 'signup'>('login');
    return (
    <>
      {currentScreen === 'login' ? (
        <Login onCreateAccount={() => setCurrentScreen('signup')}/>
      ) : (
        <TeacherSignup onBackToLogin={() => setCurrentScreen('login')}/>

      )}
    </>
    );
  // return (
  //   <main className='login-page'>
  //     <header className="brand">
  //       <div className="brand-icon">T</div>
  //       <span>tutorials</span>
  //     </header>
  //     <section className='login-content'>
  //       <div className='welcome'>
  //         <span className="eyebrow">Best Tuition yayay</span>
  //         <h1>Learning starts here</h1>
  //       </div>
  //       <div className="login-card">
  //         <h2>Welcome back</h2>
  //         <p className="login-description">Sign in to continue to your classroom.</p>
  //         <form>
  //           <label htmlFor="username">
  //             Username
  //           </label>
  //           <input id="username" type="text" placeholder="Enter your username"></input>
  //           <label htmlFor='password'>Password</label>
  //           <input id='password' type='password' placeholder='Enter your password'></input>
  //           <button type='submit'>Sign in</button>
  //         </form>
  //       </div>
  //     </section>
  //   </main>
  // );
}

export default App;