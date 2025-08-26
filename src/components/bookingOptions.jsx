import React from 'react'
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import ConfirmationCard from './confirmationCard';
//Note: Window Inner Width - 1438px

export default function BookingOptions(){

    // Major Tabs
    const [optionsOpen, setOptionsOpen] = useState(false);
    const [informationOpen, setInformationOpen] = useState(true);
    const [summaryOpen, setSummaryOpen] = useState(false);
    const [confirmationActive, setConfirmationActive] = useState(false);

    // Selected Booking
    const[bookingOption, setBookingOption] = useState('');
    const[bookingCategory, setBookingCategory] = useState('');
    const[bookingSubCategory, setBookingSubCategory] = useState('');

    // Reuired Fields
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');

    // Comment Box
    const [comment, setComment] = useState('No comment provided...');

    // Checkboxes
    const checkboxes = document.querySelectorAll('input[name="option"]');
    const subCheckboxes = document.querySelectorAll('input[name="sub-option"]');


    // Functions To Update Required Fields
    function handleFirstNameChange(event){
        setFirstName(event.target.value);
    }
    function handleLastNameChange(event){
        setLastName(event.target.value);
    }
    function handleEmailChange(event){
        setEmail(event.target.value);
    }
    function handlePhoneNumberChange(event){
        setPhoneNumber(event.target.value);
    }

    // Function To Update Comment Box
    function handleCommentChange(event){
        setComment(event.target.value);
    }

    // Function To Check If Field Is Empty
    function isEmpty(field){
        return field === '';
    }


    // Function To Handle Book Appointment Click
    function handleBook(){
        if( isEmpty(firstName) || isEmpty(lastName) || isEmpty(email) || isEmpty(phoneNumber) ){
            alert('Please Fill Out All Required Fields.');
        }
        else if(bookingOption === ''){
            alert('Please Select a Booking Option.');
        }
        else{
            setSummaryOpen(true); 
            setOptionsOpen(false); 
            setInformationOpen(false);
        }
    }

    // Function to Handle Appointment Confirmation Click
    const handleConfirmation = (e) => { 
        e.preventDefault();
        const serviceId = "service_e0ip1nd";
        const templateId = "template_8rb21ix";
        const publicKey = "7fS2I4V1MIpXCk8vh";
        const templateParams = {
            from_name: `${firstName} ${lastName}`,
            customer_email: email,
            phone_number: phoneNumber,
            chosen_style: bookingCategory,
            chosen_type: chooseBookingSubCategory(),
            to_name: 'TheZayEffect',
            comment: isEmpty(comment) ? 'No comment provided...' : comment,
        };

        //Sending Email using Emailjs
        emailjs.send(serviceId, templateId, templateParams, publicKey).then(
            (response) => {
            console.log('SUCCESS!', response.status, response.text);
            setConfirmationActive(true);
            // Resetting All Fields
            setSummaryOpen(false);
            setBookingOpen(false);
            setInformationOpen(false);
            setFirstName('');
            setLastName('');
            setEmail('');
            setPhoneNumber('');
            setComment('');
            document.getElementById('first-name').value = '';
            document.getElementById('last-name').value = '';
            document.getElementById('email').value = '';
            document.getElementById('tel').value = '';
            document.getElementById('comment-box').value = '';
            checkboxes.forEach((checkbox) => {
                    checkbox.checked = false;
            });
            frontalCheckboxes.forEach((frontalCheckbox) => {
                frontalCheckbox.checked = false;
            });
            traditionalCheckboxes.forEach((traditionalCheckbox) => {
                traditionalCheckbox.checked = false;
            });
            },
            // Error Handling
            (error) => {
            console.log('FAILED...', error);
            },
        );
    }

    // Event Listeners For Main Checkboxes
    checkboxes.forEach((checkbox) => {
        checkbox.addEventListener('change', function() {
            checkboxes.forEach((otherCheckBox) => {
                if(otherCheckBox !== checkbox){
                    otherCheckBox.checked = false;
                }
                setBookingOption(checkbox.value);
                setBookingCategory(checkbox.id);
            })
        });
    });

    // Event Listeners For Sub/Secondary Checkboxes
    subCheckboxes.forEach((subCheckbox) => {
        subCheckbox.addEventListener('change', function() {
            subCheckboxes.forEach((otherSubCheckbox) => {
                if(otherSubCheckbox !== subCheckbox){
                    otherSubCheckbox.checked = false;
                }
                setBookingSubCategory(subCheckbox.value);
            })
        });
    });

    function chooseBookingSubCategory(){
        switch(bookingSubCategory){
            case 'wig-install':
                return 'Wig Install';
            case 'pony-tail':
                return 'Ponytail/Updo';
            case 'quick-weave':
                return 'Quick Weave';
            case 'sew-in':
                return 'Sew-In';
            case 'straight-backs':
                return 'Straightbacks/Cornrows';
            case 'curls':
                return 'Curls';
            case 'styling':
                return 'Wig Styling';
            default:
                return 'None Selected...';
        }
    }

    return(
        <>
        <div id='booking-options-container' className={`flex-row overflow-visible mt-[5rem] mx-auto py-5 px-5 w-[90%] border-[1px] border-primary rounded-[5px]
        ${optionsOpen === false && informationOpen === false && summaryOpen === false ? 'mt-[10%]':'_'}`}>
            <button onClick={() => {setOptionsOpen(!optionsOpen); setSummaryOpen(false);}} className='flex justify-between w-full'>
                <div className='flex items-center justify-center'>
                    <span className={`flex justify-center items-center bg-slate-700 border-[1px] border-white rounded-[50%] w-[20px] h-[20px]
                    ${optionsOpen ? 'opacity-100' : 'opacity-50'}`}> 1 </span>
                    <span className='text-white text-[1.25rem] ml-2'>Booking Options</span>
                </div>
                {optionsOpen ? <span className='text-[1.25rem]'> - </span> : <span className='text-[1.25rem]'> + </span>}
            </button>
            <div className={`grid overflow-hidden transition-all duration-300 ease-in-out text-slate-600 text-sm
                ${optionsOpen ? 'grid-rows-[1fr] opacity-100 pt-5' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className={`${optionsOpen ? 'grid-cols-2 opacity-100 p-4' : 'hidden opacity-0'} grid justify-between`}>
                    <div htmlFor='Frontal'>
                        <input type='checkbox' name='option' value='option1' id='Frontal'/>
                        <label htmlFor='Frontal' className='ml-2'> Frontal - Pricing Varies </label>
                    </div>
                    <div htmlFor='Closure'>
                        <input type='checkbox' name='option' value='option2' id='Closure'/>
                        <label htmlFor='Closure' className='ml-2'> Closure Wig Install ($75) </label>
                    </div>
                    <div htmlFor='Traditional' className='mt-4'>
                        <input type='checkbox' name='option' value='option3' id='Traditional'/>
                        <label htmlFor='Traditional' className='ml-2'> Traditional (Leavout) - Pricing Varies </label>
                    </div>
                    <div htmlFor='Extras' className='mt-4'>
                        <input type='checkbox' name='option' value='option4' id='Extras'/>
                        <label htmlFor='Extras' className='ml-2'> Extras - Pricing Varies </label>
                    </div>
                    <div htmlFor='Wig Revamp' className='mt-4'>
                        <input type='checkbox' name='option' value='option5' id='Wig Revamp'/>
                        <label htmlFor='Wig Revamp' className='ml-2'> Wig Revamp ($25) </label>
                    </div>
                </div>
                <div className={`${bookingOption === 'option1' || bookingOption === 'option3' || bookingOption === 'option4' ? '_': 'hidden'} ${optionsOpen ? '_':'hidden'}`}>
                <span className='text-red-500'>*</span> Select a style...</div>
                <div className={`border-[1.5px] border-primary overflow-hidden grid transition-all duration-300 ease-in-out 
                ${optionsOpen ? '_' : 'hidden'} ${bookingOption === 'option1' ? 'grid-cols-2 overflow-hidden opacity-100 p-4':'hidden opacity-0'}`}>
                    <div htmlFor='wig-install'>
                        <input type='checkbox' name='sub-option' value='wig-install' id='wig-install'/>
                        <label htmlFor='wig-install' className='ml-2'> Wig Install $75 </label>
                    </div>
                    <div htmlFor='pony-tail'>
                        <input type='checkbox' name='sub-option' value='pony-tail' id='pony-tail'/>
                        <label htmlFor='pony-tail' className='ml-2'> Ponytail/Updo $80 </label>
                    </div>
                </div>
                <div className={`border-[1.5px] border-primary overflow-hidden grid transition-all duration-300 ease-in-out 
                ${optionsOpen ? '_' : 'hidden'} ${bookingOption === 'option3' ? 'grid-cols-2 opacity-100 p-4':'hidden opacity-0'}`}>
                    <div htmlFor='quick-weave'>
                        <input type='checkbox' name='sub-option' value='quick-weave' id='quick-weave'/>
                        <label htmlFor='quick-weave' className='ml-2'> Quick Weave $75 </label>
                    </div>
                    <div htmlFor='sew-in'>
                        <input type='checkbox' name='sub-option' value='sew-in' id='sew-in'/>
                        <label htmlFor='sew-in' className='ml-2'> Sew-In $80 </label>
                    </div>
                </div>
                <div className={`border-[1.5px] border-primary overflow-hidden grid transition-all duration-300 ease-in-out 
                ${optionsOpen ? '_' : 'hidden'} ${bookingOption === 'option4' ? 'min-[200px]:grid-cols-2 md:grid-cols-3 overflow-hidden opacity-100 p-4':'hidden opacity-0'}`}>
                    <div htmlFor='straight-backs'>
                        <input type='checkbox' name='sub-option' value='straight-backs' id='straight-backs'/>
                        <label htmlFor='straight-backs' className='ml-2'>  Straightbacks/Cornrows $5 </label>
                    </div>
                    <div htmlFor='curls'>
                        <input type='checkbox' name='sub-option' value='curls' id='curls'/>
                        <label htmlFor='curls' className='ml-2'> Curls $5 </label>
                    </div>
                    <div htmlFor='styling' className='min-[200px]:mt-2 md:mt-0'>
                        <input type='checkbox' name='sub-option' value='styling' id='styling'/>
                        <label htmlFor='styling' className='ml-2'> Wig Styling $5 </label>
                    </div>
                </div>
            </div>
        </div>
        <div id='information-container' className={`flex-row overflow-visible mt-10 py-5 px-5 w-[90%] border-[1px] border-primary rounded-[5px]
        ${optionsOpen === false && informationOpen === false && summaryOpen === false ? 'mt-[10%]':'_'} mx-auto`}>
            <button onClick={() => {setInformationOpen(!informationOpen); setSummaryOpen(false)}} className='flex justify-between w-full'>
                <div className='flex items-center justify-center'>
                    <span className={`flex justify-center items-center bg-slate-700 border-[1px] border-white rounded-[50%] w-[20px] h-[20px]
                    ${informationOpen ? 'opacity-100' : 'opacity-50'}`}> 2 </span>
                    <span className='text-white text-[1.25rem] ml-2'> Contact Information</span>
                </div>
                {informationOpen ? <span className='text-[1.25rem]'> - </span> : <span className='text-[1.25rem]'> + </span>}
            </button>
            <div className={`grid overflow-visible transition-all duration-300 ease-in-out text-slate-600 min-[200px]:text-md lg:text-sm
                ${informationOpen ? 'grid-rows-[1fr] opacity-100 pt-5' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className={`${informationOpen ? 'min-[200px]:grid-cols-1 min-[500px]:grid-cols-2 opacity-100' : 'hidden opacity-0'} grid p-4 mb-4 font-secondary`}>
                    <div htmlFor='first-name' className='w-[80%] p-4 '>
                        <label htmlFor='first-name' className='text-white'> First Name <span className='text-red-500'>*</span> </label><br/>
                        <input type='text' id='first-name' onChange={handleFirstNameChange} className='min-[200px]:w-[100%]  min-[500px]:w-[80%] h-[30px] px-2' placeholder='First Name Here' required/>
                    </div>
                    <div htmlFor='last-name' className='w-[80%] p-4'>
                        <label htmlFor='last-name' className='text-white'> Last Name <span className='text-red-500'>*</span> </label><br/>
                        <input type='text' id='last-name' onChange={handleLastNameChange} className='min-[200px]:w-[100%]  min-[500px]:w-[80%] h-[30px] px-2' placeholder='Last Name Here' required/>
                    </div>
                    <div htmlFor='email' className='w-[80%] p-4'>
                        <label htmlFor='email' className='text-white'> Email <span className='text-red-500'>*</span> </label><br/>
                        <input type='email' id='email' onChange={handleEmailChange} className='min-[200px]:w-[100%]  min-[500px]:w-[80%] h-[30px] px-2' placeholder='ExampleEmail@yahoo.com' required/>
                    </div>
                    <div htmlFor='tel' className='w-[80%] p-4'>
                        <label htmlFor='tel' className='text-white'> Phone Number <span className='text-red-500'>*</span> </label><br/>
                        <input type='tel' id='tel' onChange={handlePhoneNumberChange} className='min-[200px]:w-[100%]  min-[500px]:w-[80%] h-[30px] px-2' placeholder='123-456-7890' pattern='[0-9]{3}-[0-9]{3}-[0-9]{4}' required/>
                    </div>
                    <div className='w-[80%] p-4 mt-4 text-white'>
                        <button onClick={handleBook} className='border-[1px] bg-slate-800 rounded-[5px] min-[200px]:w-[225px] min-[500px]:w-[80%] p-2 hover:bg-slate-500 hover:border-[1.5px] hover:translate-y-[-.2rem]'> 
                        <span className='font-bold font-secondary'> Book Appointment </span> </button>
                    </div>
                    <div className='font-secondary text-white p-4'><span className='text-red-500'>*</span> Indicates a required field. </div>
                </div>
            </div>
        </div>
        <div id='summary-container' className={`flex-row overflow-hidden mt-10 py-5 px-5 w-[90%] border-[1px] border-primary rounded-[5px]
        ${optionsOpen === false && informationOpen === false && summaryOpen === false ? 'mt-[10%]':'_'} mx-auto`}>
            <button className='flex justify-between w-full cursor-default'>
                <div className='flex items-center justify-center'>
                    <span className={`flex justify-center items-center bg-slate-700 border-[1px] border-white rounded-[50%] w-[20px] h-[20px]
                    ${summaryOpen ? 'opacity-100' : 'opacity-50'}`}> 3 </span>
                    <span className='text-white text-[1.25rem] ml-2'>Summary</span>
                </div>
                {summaryOpen ? <span className='text-[1.25rem]'> - </span> : <span className='text-[1.25rem]'> + </span>}
            </button>
            <div className={`grid overflow-hidden transition-all duration-300 ease-in-out text-slate-600 text-sm
                ${summaryOpen ? 'grid-rows-[1fr] opacity-100 pt-5' : 'grid-rows-[0fr] hidden opacity-0'}`}>
                <h1 className='text-white min-[200px]:w-[40%] md:w-[100%] min-[200px]:p-3 md:p-0 text-center min-[200px]:text-sm md:text-2xl'> Thank you for booking with <span className='font-main text-primary min-[200px]:text-2xl md:text-4xl'>TheZayEffect</span> ! </h1>
                <div className={`${summaryOpen ? 'block opacity-100' : 'hidden opacity-0'} grid justify-between p-4 text-primary`}>
                    <h1> First Name: <span className='text-white'>{firstName}</span>  </h1>
                    <h1 className='pt-5'> Last Name: <span className='text-white'>{lastName}</span>  </h1>
                    <h1 className='pt-5'> Email: <span className='text-white'>{email}</span>  </h1>
                    <h1 className='pt-5'> Phone Number: <span className='text-white'>{phoneNumber}</span>  </h1>
                    <h1 className='pt-5'> Chosen Style: <span className='text-white'>{bookingCategory}</span> </h1>  
                    <h1 className={`pt-5 ${bookingOption === 'option2' || bookingOption === 'option5' ? 'hidden' : '_'}`}> Chosen Type: <span className='text-white'>{chooseBookingSubCategory()}</span> </h1>
                    <h1 className='pt-5 text-white'> Incorrect information? <span onClick={() => {setOptionsOpen(true); setInformationOpen(true); setSummaryOpen(false)}} className='underline text-purple-500 cursor-pointer'> Click Here</span> to fix...</h1>        
                    <div htmlFor='comment-box' className='pt-8'>
                        <span className='text-white'>Any Additional Comments?</span><br/>
                        <textarea id='comment-box' onChange={handleCommentChange} className='w-[750px] h-[100px] mt-2 p-2 border-[2px] border-slate-500 rounded-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer text-black' placeholder='Comment Here (Including Your Preferred Date)...'/>
                    </div>
                    <div className='w-[60%] mt-10 text-white'>
                        <button onClick={handleConfirmation} className='border-[1px] bg-slate-800 rounded-[5px] w-[50%] p-2 hover:bg-slate-500 hover:border-[1.5px] hover:translate-y-[-.2rem]'> 
                        <span className='font-bold font-secondary text-white'> Confirm Appointment </span> </button>    
                    </div>
                </div>
            </div>
        </div>
        <div id='confirmation-card-container'>
            <ConfirmationCard confirmationActive={confirmationActive} setConfirmationActive={setConfirmationActive} customerName={firstName}/>
        </div>
        </>
        
    )

}