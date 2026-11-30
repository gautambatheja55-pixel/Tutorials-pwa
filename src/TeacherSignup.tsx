import './TeacherSingup.css'

function TeacherSignup({onBackToLogin}: {onBackToLogin: () => void}){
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
                    <form>
                        <label htmlFor='fullName'>Full name</label>
                        <input id='fullname' type='text' placeholder='Enter your full name' required></input>
                        <label htmlFor='email'>Email address</label>
                        <input id='email' type='email' placeholder='Enter your email' required></input>
                        <label htmlFor='signupPassword'>Password</label>
                        <input id='signupPassword' type='password' placeholder='Create a password' required></input>
                        <label htmlFor='confirmPassword'>Confirm password</label>
                        <input id='confirmPassword' type='password' placeholder='enter your password again' required></input>
                        <button type='submit' className='signup-submit'>Create Account</button>
                    </form>
                   <p className='login-promt'>
                    Already have an account? <button type='button' onClick={onBackToLogin}>Sign in</button></p> 
                </div>
            </section>
        </main>

    );
}

export default TeacherSignup;