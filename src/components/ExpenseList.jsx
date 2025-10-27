import './ExpenseList.css'
import ExpenseItem from './ExpenseItem';

const ExpenseList = (props)=>{

    return (
      props.listExpenses.length === 0 ?<h2 className='expenses-list__fallback'>No expenses found for selected year {props.setYear}.</h2> :

      <ul className='expenses-list'>{
     props.listExpenses.map(expense=><ExpenseItem key={expense.id} title={expense.title} expenseAmount={expense.amount} dateExpense = {expense.date}/>
     )}
     </ul>
    );
}

export default ExpenseList;