import './Login.css'
import { useState } from 'react'

function Login({onCreateAccount} : {onCreateAccount: () => void}){
    const [loginType, setLoginType] = useState<'teacher' | 'student'>('teacher');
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
                    <form>
                        <label htmlFor="username">
                            {loginType === 'teacher' ? 'Email address' : 'Username'}
                        </label>
                        <input id='username' type={loginType === 'teacher' ? 'email' : 'text'}
                        placeholder={
                            loginType === 'teacher' ? 'Enter your email' : 'Enter your username'}/>

                        <label htmlFor='password'>Password</label>
                        <input id='password' type='password' placeholder='Enter your password'/>
                        <button className='login-submit' type='submit'>Sign in</button>                     
                    </form>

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