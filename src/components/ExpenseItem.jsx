import './ExpenseItem.css'

function ExpenseItem(){

    return (
        <div className='expense-item'>
            <div>16-10-2025</div>
            <div className='expense-item__description'>
            <h2>Insureanse</h2>
            <div className='expense-item__price'>100.2</div>
            </div>
        </div>
    );

}

export default ExpenseItem;