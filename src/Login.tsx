import './Login.css'
import { useState } from 'react'
import { supabase } from './supabase';

function Login({
    onCreateAccount,onLoginSuccess
} : {onCreateAccount: () => void;
    onLoginSuccess: () => void;
}){
    const [loginType, setLoginType] = useState<'teacher' | 'student'>('teacher');
    const [email, setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [message, setMessage] = useState('');

    async function handleLogin(e:{ preventDefault:() => void}){
        e.preventDefault();
        setMessage('');
        const {data,error} = await supabase.auth.signInWithPassword({
            email,
            password });
        if (error){
            setMessage(error.message);
            return;
        }
        if (data.user){
            onLoginSuccess;
        }
    }
    return (
        <main className='login-page'>
            <header className='brand'>
                <div className='brand-icon'>T</div>
                <span>tutorials</span>
            </header>
            <section className='login-content'>
                <div className='welcome'>
                    <span className='eyebrow'>MANAGEMENT SOFTWARE</span>
                </div>
                <div className='login-card'>
                    <p className='login-description'>Sign in to continue to your classroom</p>
                    <div className='login-switch'>
                        <div className={`login-indicator ${loginType=== 'student' ? 'student' : ''}`}/>
                        <button className= {loginType === 'teacher' ? 'selected' : ''} 
                                onClick={() => setLoginType('teacher')} 
                                type="button">
                                    Teacher
                                </button>

                        <button className={loginType === 'student' ? 'selected' : ''}
                                onClick={() => setLoginType('student')}
                                type="button">Student

                        </button>
                    </div>
                    <form onSubmit={handleLogin}>
                        <label htmlFor="username">
                            {loginType === 'teacher' ? 'Email address' : 'Username'}
                        </label>
                        <input 
                            id='username' 
                            type={loginType === 'teacher' ? 'email' : 'text'}
                            placeholder={loginType === 'teacher' ? 'Enter your email' : 'Enter your username'}
                            value={loginType === 'teacher' ? email : ''}
                            onChange={(e) => setEmail(e.target.value)}
                            />

                        <label htmlFor='password'>Password</label>
                        <input 
                        id='password' 
                        type='password' 
                        placeholder='Enter your password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        />
                        <button className='login-submit' type='submit'>Sign in</button>                     
                    </form>
                    {message && <p>{message}</p>}
                    {loginType === 'teacher' && (
                        <p className='signup-prompt'>
                            New to Tutorials? <button type='button' onClick={onCreateAccount}>Create account</button>
                        </p>
                    )}
                </div>
            </section>
        </main>
    );
}

export default Login;