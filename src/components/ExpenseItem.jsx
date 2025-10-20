import './ExpenseItem.css'
import ExpenseDate from './ExpenseDate';
import Card from './Card'

function ExpenseItem(props){

    const clickHandler = ()=>{
        console.log("button clicked")
    };


    return (
        <Card className='expense-item'>
            
           <ExpenseDate expenseDate = {props.dateExpense}></ExpenseDate>

            <div className='expense-item__description'>
            <h2>{props.title}</h2>
            <div className='expense-item__price'>{props.expenseAmount}</div>
            </div>
            <button onClick={clickHandler}> Change title</button>
        </Card>
    );

}

export default ExpenseItem;