import './Tests.css';
import { useState } from 'react';
import { ClipboardList, History, ChevronRight, ArrowLeft } from 'lucide-react';
import { supabase } from './supabase';

function Tests(){
    const [currentView,setCurrentView] = useState<'main' | 'create' | 'past'>('main');
    const [testTitle, setTestTitle] = useState('');
    const [selectedClass, setSelectedClass] = useState('10');
    const [duration, setDuration] = useState('60');
    const [questionImages, setQuestionImages] = useState<File[]>([]);

    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>){
        const files = Array.from(e.target.files || []);
        setQuestionImages(previous => [...previous, ...files]);
        e.target.value='';
    }

    async function handlePublishTest(){
        const {data: {user}, error}= await supabase.auth.getUser();
        if (error|| !user){
            alert('Please login again');
            return;
        }
        const {data: test, error: testError}=await supabase
        .from('tests')
        .insert({
            owner_id: user.id,
            title: testTitle,
            target_class: selectedClass,
            duration_minutes: Number(duration),
            status: 'draft'
        })
        .select('id')
        .single();

        if (testError){
            alert(testError.message);
            return;
        }

        const uploadedPaths: string[] = [];
        for (let i =0 ; i < questionImages.length; i++){
            const file = questionImages[i];
            const filePath = `${user.id}/${test.id}/page-${i+1}-${test.id}/page-${i+1}-${crypto.randomUUID()}`;
            const {error: uploadError} = await supabase
            .storage
            .from('test-papers')
            .upload(filePath,file);

            if (uploadError){
                alert(uploadError.message);
                return;
            }
            uploadedPaths.push(filePath);
        }

        const imageRecords= uploadedPaths.map((path, index) => ({
            test_id:test.id,
            storage_path:path,
            page_number: index + 1
        }));

        const {error: imageError} = await supabase
        .from('test_images')
        .insert(imageRecords);

        if (imageError){
            alert(imageError.message);
            return;
        }

        const {error: publishError} = await supabase
        .from('tests')
        .update({status:'published'})
        .eq('id', test.id);

        if (publishError){
            alert(publishError.message);
            return;
        }
        alert('test uploaded!');
    }
    return (
        <div className='tests-screen'>
            { currentView === 'main' && (
                <>
                    <div className='tests-heading'>
                        <span className='card-label'>CLASSROOM ASSESSMENTS</span>
                        <h1>Tests</h1>
                        <p>Create tests and track your student's progress.</p>
                    </div>
                    <div className='tests-section'>
                        <div className='home-card fees-card test-option' onClick={() => setCurrentView('create')}>
                            <div className='card-heading'>
                                <div>
                                    <span className='card-label'>NEW ASSESSMENT</span>
                                    <h2>Create a test</h2>
                                </div>
                                <div className='card-icon'>
                                    <ClipboardList/>
                                </div>
                            </div>
                            <p>Upload test papers and assign task to your students</p>
                            <button className='card-action' type='button' onClick={handlePublishTest}>
                                Upload <ChevronRight/>
                            </button>
                        </div>
                        <div className='card-heading'>
                            <div>
                                <span className='card-label'>TEST HISTORY</span>
                                <h2>Past tests</h2>
                            </div>
                            <div className='card-icon'>
                                <History/>
                            </div>
                        </div>
                        <p>View previously published tests and their details</p>
                        <button className='card-action' type='button'>
                            View History <ChevronRight/>
                        </button>
                    </div>
                </>
            )}
            {currentView !=='main' && (
                <div className='tests-subpage'>
                    <button className='tests-back' onClick={() => setCurrentView('main')}>
                        <ArrowLeft/>
                        Back to Tests
                    </button>
                    
                    {currentView === 'create' && (
                        <div className='create-test'>
                            <span className='card-label'>NEW ASSESSMENT</span>
                            <h1>Create a test</h1>
                            <p>Set up a new classroom test</p>
                            <div className='test-form'>
                                <div className='test-field'>
                                    <label>Test Title</label>
                                    <input 
                                    type='text'
                                    placeholder='maths'
                                    value={testTitle}
                                    onChange={e => setTestTitle(e.target.value)}/>
                                </div>
                        
                                <div className='test-field'>
                                    <label>Assign to Class</label>
                                    <select
                                    value={selectedClass}
                                    onChange={e => setSelectedClass(e.target.value)}>
                                        <option value='8'>Class 8</option>
                                        <option value='9'>Class 9</option>
                                        <option value='10'>Class 10</option>
                                    </select>
                                </div>

                                <div className='test-field'>
                                    <label>Test Duration</label>
                                    <div className='duration-input'>
                                        <input 
                                        type='number'
                                        min='1'
                                        max='400'
                                        value={duration}
                                        onChange={e => setDuration(e.target.value)}/>
                                        <span>minutes</span>
                                    </div>
                                </div>

                                <div className='test-field'>
                                    <label>Test Paper</label> 
                                    <p className='field-description'>Upload clear photos of every page of your test paper</p>   
                                    <label className='upload-area'>Add test photos</label>
                                    <input type='file' accept='image/jpeg,image/png,image/webp' multiple onChange={handleImageChange} ></input>
                                    <div className='selected-images'>
                                        {questionImages.map((file,index) => (
                                            <div className='selected-image' key={`${file.name}-${index}`}>
                                                <span>{index + 1}. {file.name}</span>
                                                <button type='button' onClick={() => setQuestionImages(previous => previous.filter((_,i) => i !== index))}>
                                                    Remove
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <button className='publish-test-button' type='button'>Continue</button>
                        </div>
                    </div>       
                    )}

                    {currentView === 'past' && (
                        <>
                            <span className='card-label'>TEST HISTORY</span>
                            <h1>Past Tests</h1>
                            <p>Your previously published tests will appear here</p>
                        </>
                    )}
                    </div>
            )}
            </div>
    );
}

export default Tests;




                            
