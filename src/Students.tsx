import './Students.css';
import { useState } from 'react';

function Students(){
    const [isAdding, setIsAdding] = useState(false);
    return (
        <div className='students-screen'>
            <div className='students-heading'>
                <div>
                    <span className='card-label'>CLASSROOM DATABASE</span>
                    <h1>Students: </h1>
                    <p>Manage your students and their accounts</p>
                </div>
                <button className='add-student-button'
                onClick={()=>setIsAdding(true)}>
                    Add a new Student
                </button>
            </div>
            {isAdding && (
                <div className='registration-container'>
                    <div className='registration-heading'>
                        <div>
                            <span className='card-label'>NEW ADMISSION</span>
                            <h2>Student Details: </h2>
                            <p>Enter the information to register a student below</p>
                        </div>
                    <button className="close-registration" onClick={() => setIsAdding(false)}>Finished</button></div>
                    <form className='student-form'>
                        <div className='form-group'>
                            <label>Full Name *</label>
                            <input type='text' placeholder='name of student' required></input>
                        </div>
                        <div className='form-group'>
                            <label>Class *</label>
                            <select required defaultValue="">
                                <option value="" disabled>select class</option>
                                <option value="8" >Class 8</option>
                                <option value="9" >Class 9</option>
                                <option value="10" >Class 10</option>
                            </select>
                        </div>
                        <div className='form-group'>
                            <label>Parent's contact *</label>
                            <input type='tel' placeholder='+91' required></input>
                        </div>
                        <div className='form-group'>
                            <label>Student's contact</label>
                            <input type='tel' placeholder='Optional'></input>
                        </div>
                        <div className='form-group'>
                            <label>In this class until *</label>
                            <input type='date' required></input>
                        </div>
                        <button type='submit' className='save-student-button'>
                            Save & Add Next Student
                        </button>
                    </form></div>
            )}
        </div>
    );
}

export default Students;