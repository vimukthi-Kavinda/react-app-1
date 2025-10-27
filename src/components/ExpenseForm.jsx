 import './ExpenseForm.css'
 import { useState } from 'react';
 
 const ExpenseForm = (props)=>{

    // const[enteredTitle,setEnterenTitle] = useState('');//for first time rendering its empty string 

    // const[enteredAmount,setEnterenAmount] = useState('');//for first time rendering its empty string 

    // const[enteredDate,setEnterenDate] = useState('');//for first time rendering its empty string 


    //instead of above use one use state and split variables and
    //use one set method to set state vars

    const[userInput,setUserInput] =useState({
        enteredTitle:'',
        enteredAmount:'',
        enteredDate:''
    });
    //setUserInput is the common method use to set defined state vars
    //userInput use to access all these defoned state vars






    //still we dont use, state variables - only set(update) those on events


    //event handler sgould be inside component
    const titleOnchangeEventHandler = (event)=>{ //sincethis is an event handler got event param
            setUserInput((prevState)=>{
                 return {...prevState, 
                enteredTitle:event.target.value
                 }
            });
    };

     const amountOnchangeEventHandler = (event)=>{
        setUserInput((prevStat)=>
            {
                return {...prevStat, //spread prevStat key valeues in this ..# but ...prevStat might refer to the same old state.
                enteredAmount:event.target.value}// but override enteredAmount key with this value
            });
    };


    //using oervious tste with arrow function -> BEST practice **********************
     const dateOnchangeEventHandler = (event)=>{ 
        
             setUserInput((prevState)=>{
                return {...prevState, //prevState represents the latest state value (even if multiple updates were queued)
                enteredDate:event.target.value};
            });
    };


    const submitHandler = (event)=>{
        event.preventDefault();//stop sending request on form submit - so wont refersh the page

        //access state set data on submit button click - access through userInput
        const data = {title:userInput.enteredTitle,date:new Date(userInput.enteredDate)
            ,amount:userInput.enteredAmount};

            setUserInput(()=>{
                return {
                    enteredAmount:'',
                    enteredTitle:'',
                enteredDate:''};
            });


            //console.log(data);
            props.onSaveOnExpenseForm(data);//setting parent prop - with data

    };


    return(<form onSubmit={submitHandler}>
         <div className='new-expense__controls'>
            <div className='new-expense__control'>
                <label>Title</label>
                <input type='text' value={userInput.enteredTitle} onChange={titleOnchangeEventHandler}></input>
            </div>
             <div className='new-expense__control'>
                <label>Amount</label>
                <input type='number'  value={userInput.enteredAmount} onChange={amountOnchangeEventHandler}></input>
            </div>
            <div className='new-expense__control'>
                <label>Date</label>
                <input type='date' value={userInput.enteredDate} onChange={dateOnchangeEventHandler}></input>
            </div>
         </div>
         <div className='new-expense__actions'>
            <button type = 'submit'>Add expense</button>
         </div>
    </form>);
 };

 export default ExpenseForm;