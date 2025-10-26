 import './ExpenseForm.css'
 
 const ExpenseForm = ()=>{

    //event handler sgould be inside component
    const txtOnchangeEventHandler = (event)=>{ //sincethis is an event handler got event param
        //event.target.value - gives that perticular events origin field's current value
            console.log(event.target.value);
    };



    return(<form>
         <div className='new-expense__controls'>
            <div className='new-expense__control'>
                <label>Title</label>
                <input type='text' onChange={txtOnchangeEventHandler}></input>
            </div>
             <div className='new-expense__control'>
                <label>Amount</label>
                <input type='number'></input>
            </div>
            <div className='new-expense__control'>
                <label>Date</label>
                <input type='date'></input>
            </div>
         </div>
         <div className='new-expense__actions'>
            <button type = 'submit'>Add expense</button>
         </div>
    </form>);
 };

 export default ExpenseForm;