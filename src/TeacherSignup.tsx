import './TeacherSingup.css'
import { useState } from 'react';
import { supabase } from './supabase';

function TeacherSignup({onBackToLogin}: {onBackToLogin: () => void}){
    const [fullName,setFullName] = useState('');
    const [email,setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword,setConfirmPassword]= useState('');
    const [loading,setLoading] = useState(false);
    const [message, setMessage] = useState(''); 

    async function handleSignup(e: {preventDefault: ()=> void}){
        e.preventDefault();
        if (password !== confirmPassword){
            setMessage('Passwords do not match');
            return;
        }

        setLoading(true);
        setMessage('');

        const {error} = await supabase.auth.signUp({
            email:email,
            password:password,
            options:{
                data:{
                    full_name:fullName
                },
                emailRedirectTo:window.location.origin
            }
        });
        setLoading(false);
        if (error){
            setMessage(error.message);
            return;
        }
        setMessage('Account created! Verify your email');

    }
    return(
        <main className='signup-page'>
             <header className="brand">
                <div className="brand-icon">T</div>
                <span>tutorials</span>
            </header>
            <section className='signup-content'>
                <div className='signup-heading'>
                    <span className='eyebrow'>Get Started</span>
                    <h1>Create a teacher account</h1>
                    <p>Set up  your classroom on Tutorials</p>
                </div>
                <div className='signup-card'>
                    <form onSubmit={handleSignup}>
                        <label htmlFor='fullName'>Full name</label>
                        <input id='fullname' type='text' placeholder='Enter your full name' value={fullName} onChange={(e) => setFullName(e.target.value)} required></input>
                        <label htmlFor='email'>Email address</label>
                        <input id='email' type='email' placeholder='Enter your email' value={email} onChange={(e) => setEmail(e.target.value)} required></input>
                        <label htmlFor='signupPassword'>Password</label>
                        <input id='signupPassword' type='password' placeholder='Create a password' value={password} onChange={(e) => setPassword(e.target.value)} required></input>
                        <label htmlFor='confirmPassword'>Confirm password</label>
                        <input id='confirmPassword' type='password' placeholder='enter your password again' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required></input>
                        <button type='submit' className='signup-submit' disabled={loading}>
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>
                    {message && <p>{message}</p>}
                   <p className='login-promt'>
                    Already have an account? <button className="signofgod" type='button' onClick={onBackToLogin}>Sign in</button></p> 
                </div>
            </section>
        </main>

    );
}

export default TeacherSignup;