import './Expenses.css';
import ExpenseItem from './ExpenseItem';

function Expenses(props){ 
return(
    <div className='expenses'>
      <p>lets start</p>
      <ExpenseItem title={props.expenses[0].title} expenseAmount={props.expenses[0].amount} dateExpense = {props.expenses[0].dateExpense}/>
      <ExpenseItem title={props.expenses[1].title} expenseAmount={props.expenses[1].amount} dateExpense = {props.expenses[1].dateExpense}/>
      <ExpenseItem title={props.expenses[2].title} expenseAmount={props.expenses[2].amount} dateExpense = {props.expenses[2].dateExpense}/>
      <ExpenseItem title={props.expenses[3].title} expenseAmount={props.expenses[3].amount} dateExpense = {props.expenses[3].dateExpense}/>

    </div>);
    
}

export default Expenses;