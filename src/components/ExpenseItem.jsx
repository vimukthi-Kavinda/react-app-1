import './ExpenseItem.css'

function ExpenseItem(props){

    return (
        <div className='expense-item'>
            
            <div className='expense-item__date'>
                <div>{props.dateExpense.getDate()}</div>
                <div>{props.dateExpense.toLocaleString('en-US',{'month':'long'})}</div>
                <div>{props.dateExpense.getFullYear()}</div>
            </div>


            
            <div className='expense-item__description'>
            <h2>{props.title}</h2>
            <div className='expense-item__price'>{props.expenseAmount}</div>
            </div>
        </div>
    );

}

export default ExpenseItem;