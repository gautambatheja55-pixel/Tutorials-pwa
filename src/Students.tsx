import './Students.css';
import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { supabase } from './supabase';
import { Activity } from 'lucide-react';

const initialForm={
    full_name:'',
    current_class:'',
    parent_phone: '',
    student_phone:'',
    course:'',
    class_end_date:''
};

function Students(){
    const [currentView, setCurrentView] = useState<'main' | 'add' | 'activity'>('main');
    const [formData, setFormData] = useState(initialForm);
    const [isSaving,setIsSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [credentials, setCredentials] = useState<{
        full_name: string;
        username: string;
        password: string;
    } | null>(null);

    function handleChange(
        event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ){
        const {name,value} = event.currentTarget;
        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event: SyntheticEvent<HTMLFormElement>){
        event.preventDefault();
        setIsSaving(true);
        setErrorMessage('');
        setCredentials(null);
        try {
            const {data,error} = await supabase.functions.invoke(
                'create-student',
                {
                    body:{
                        ...formData,
                        current_class: Number(formData.current_class)
                    }
                }
            );
            if (error) throw error;
            if (data?.error) throw new Error(data.error);
            setCredentials(data.student);
            setFormData(initialForm);
        } catch (error){
            console.error('Student creation failed: ',error);

            setErrorMessage(error instanceof Error ? error.message : 'something went wrong');

        } finally {
            setIsSaving(false);
        }
    }
    return (
        <div className='students-screen'>
            {currentView === 'main' && (
                <>
                    <div className='students-heading'>
                    <span className='card-label'>Students Tab</span>
                    
                    <p>Manage your students and their accounts</p>
                </div>
                <div className='students-section'>
                    <div className='home-card fees-card student-option' onClick={() => setCurrentView('add')}>
                        <div className='card-heading'>
                            <div className='card-icon'>+</div>
                        </div>
                          <h2>Add a new student</h2>
                          <p>Register a student and create their login credentials.</p>
                            <button className='card-action' type='button'>
                            Add New Student </button>
                    
                    </div>
                
            </div>

            <div className='home-card leaderboard-card student-option'
            onClick={()=> setCurrentView('activity')}>
                <div className='card-heading'>
                    <div className='card-icon'>
                        <Activity/>
                    </div>
                </div>
                <h2>Students activity</h2>
                <p>View recent activity</p>
                <button className='card-action' type='button'>
                    View Activity 
                </button>
            </div>
            
                </>
            )}
           
            {currentView === 'add' && (
                <div className='registration-container'>
                    <div className='registration-heading'>
                        <div>
                            <span className='card-label'>NEW ADMISSION</span>
                            <h2>Student Details: </h2>
                            <p>Enter the information to register a student below</p>
                        </div>
                    <button 
                    className="close-registration"
                    type='button' 
                    onClick={() => setCurrentView('main')}>Finished</button></div>
                    <form className='student-form' onSubmit={handleSubmit}>
                        <div className='form-group'>
                            <label>Full Name *</label>
                            <input name="full_name" type='text' placeholder='name of student' value={formData.full_name} onChange={handleChange} required></input>
                        </div>
                        <div className='form-group'>
                            <label>Class *</label>
                            <select name='current_class' value={formData.current_class} onChange={handleChange} required defaultValue="">
                                <option value="" disabled>select class</option>
                                <option value="8" >Class 8</option>
                                <option value="9" >Class 9</option>
                                <option value="10" >Class 10</option>
                            </select>
                        </div>
                        <div className='form-group'>
                            <label>Parent's contact *</label>
                            <input type='tel' name='parent_phone' value={formData.parent_phone} onChange={handleChange} placeholder='+91' required></input>
                        </div>
                        <div className='form-group'>
                            <label>Student's contact</label>
                            <input type='tel' name='student_phone' value={formData.student_phone} onChange={handleChange} placeholder='Optional'></input>
                        </div>
                        <div className='form-group'>
                            <label>Course *</label>
                            <input type='text' name='course' placeholder='subject' value={formData.course} onChange={handleChange} required></input>
                        </div>
                        <div className='form-group'>
                            <label>In this class until *</label>
                            <input type='date' name='class_end_date' value={formData.class_end_date} onChange={handleChange} required></input>
                        </div>

                        {errorMessage && (
                            <p className='form-error'>{errorMessage}</p>
                        )}

                        {credentials && (
                            <div className='student-credentials'>
                                <h3>Student account created</h3>
                                <p>{credentials.full_name}</p>

                                <label>Username</label>
                                <p>{credentials.username}</p>

                                <label>Temporary Password</label>
                                <p>{credentials.password}</p>

                                <small>Save these credentials and share them with the student. The password will not be shown again.</small>
                            </div>
                        )}
                        <button type='submit' className='save-student-button' disabled={isSaving}>
                            {isSaving ? 'Creating account...' : 'Save & add next student'}
                        </button>
                    </form></div>
            )}
        </div>
    );
}

export default Students;