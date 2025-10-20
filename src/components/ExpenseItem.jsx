import './ExpenseItem.css'
import ExpenseDate from './ExpenseDate';
import Card from './Card'
import {useState} from 'react';

function ExpenseItem(props){

    //title - current value of element
    //setTitle -  function to update title value
    const[title,setTitle]=useState(props.title);//accessing prop's title element - initially its props.title value rendered

    const clickHandler = ()=>{
        setTitle('Updated');//rerendring happens with newly set value
        console.log(title)
    };

    //now on <h2>{title}</h2> - because we fetch value from useStatev- we set use state title variable in component -  then that variable is managed by react state

    return (
        <Card className='expense-item'>
            
           <ExpenseDate expenseDate = {props.dateExpense}></ExpenseDate>

            <div className='expense-item__description'>
            <h2>{title}</h2> 
            <div className='expense-item__price'>{props.expenseAmount}</div>
            </div>
            <button onClick={clickHandler}> Change title</button>
        </Card>
    );

}

export default ExpenseItem;