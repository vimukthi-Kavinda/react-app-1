import './Expenses.css';
import ExpenseItem from './ExpenseItem';
import Card from './Card';

function Expenses(props){ 

    //shell component - card
    //inside JSX expression block map list data to ExpenseItems
    //JSX expression block - execute this one statement in {} and use its value here
return(
    <Card className='expenses'>

    {
     props.expenses.map(expense=><ExpenseItem title={expense.title} expenseAmount={expense.amount} dateExpense = {expense.dateExpense}/>)
    }
    </Card>);
    
}

export default Expenses;