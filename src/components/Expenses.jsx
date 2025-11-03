import './Expenses.css';
import ExpenseItem from './ExpenseItem';
import Card from './Card';
import { useState } from 'react';
import ExpensesFilter from './ExpenseFilter';
import ExpenseList  from './ExpenseList';
import ExpenseChart from './Chart/ExpenseChart';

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

<ExpenseChart expenses={filteredExpenses}></ExpenseChart>
    <ExpenseList listExpenses = {filteredExpenses} setYear = {filterYear}></ExpenseList>
    </Card>);
    
}

export default Expenses;