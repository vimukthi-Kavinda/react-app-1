import './Expenses.css';
import ExpenseItem from './ExpenseItem';
import Card from './Card';

function Expenses(props){ 


    //shell component - card
    //inside JSX expression block map list data to ExpenseItems
    //JSX expression block - execute this one statement in {} and use its value here
    //when creating component list always add key - set PK for DB data - need to uniqly identify each componant
return(
    <Card className='expenses'>

    {
     props.expenses.map(expense=><ExpenseItem key={expense.id} title={expense.title} expenseAmount={expense.amount} dateExpense = {expense.date}/>)
    }
    </Card>);
    
}

export default Expenses;