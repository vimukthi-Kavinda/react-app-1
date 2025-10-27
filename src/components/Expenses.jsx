import './Expenses.css';
import ExpenseItem from './ExpenseItem';
import Card from './Card';
import { useState } from 'react';
import ExpensesFilter from './ExpenseFilter';

function Expenses(props){ 

  const [filterYear,setFilterYear]=useState('2020');

  const onYearChangeHandler = selectedYear => {
    setFilterYear(selectedYear);
  };

  const filteredExpenses = props.expenses.filter(expense=>expense.date.getFullYear().toString()===filterYear);

    //shell component - card
    //inside JSX expression block map list data to ExpenseItems
    //JSX expression block - execute this one statement in {} and use its value here
    //when creating component list always add key - set PK for DB data - need to uniqly identify each componant
return(
    <Card className='expenses'>
      <ExpensesFilter selected={filterYear} onChangeYear={onYearChangeHandler}></ExpensesFilter>

    {
      filteredExpenses.length === 0 ?<p>No expenses found for selected year {filterYear}.</p>:
     filteredExpenses.map(expense=><ExpenseItem key={expense.id} title={expense.title} expenseAmount={expense.amount} dateExpense = {expense.date}/>)
    }
    </Card>);
    
}

export default Expenses;