 import './ExpenseForm.css'
 import { useState } from 'react';
 
 const ExpenseForm = ()=>{

    const[enteredTitle,setEnterenTitle] = useState('');//for first time rendering its empty string 

    const[enteredAmount,setEnterenAmount] = useState('');//for first time rendering its empty string 

    const[enteredDate,setEnterenDate] = useState('');//for first time rendering its empty string 

    //still we dont use, state variables - only set(update) those on events


    //event handler sgould be inside component
    const titleOnchangeEventHandler = (event)=>{ //sincethis is an event handler got event param
        //event.target.value - gives that perticular events origin field's current value
            setEnterenTitle(event.target.value);
    };

     const amountOnchangeEventHandler = (event)=>{
        setEnterenAmount(event.target.value);
    };

     const dateOnchangeEventHandler = (event)=>{ 
        
            setEnterenDate(event.target.value);
    };



    return(<form>
         <div className='new-expense__controls'>
            <div className='new-expense__control'>
                <label>Title</label>
                <input type='text' onChange={titleOnchangeEventHandler}></input>
            </div>
             <div className='new-expense__control'>
                <label>Amount</label>
                <input type='number' onChange={amountOnchangeEventHandler}></input>
            </div>
            <div className='new-expense__control'>
                <label>Date</label>
                <input type='date' onChange={dateOnchangeEventHandler}></input>
            </div>
         </div>
         <div className='new-expense__actions'>
            <button type = 'submit'>Add expense</button>
         </div>
    </form>);
 };

 export default ExpenseForm;