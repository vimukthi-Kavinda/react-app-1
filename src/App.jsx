import './App.css'
import Expenses from './components/Expenses';
import NewExpense from './components/NewExpense'
import { useState } from 'react';


const INIT_EXPENSES = [
    // {'title':'Insurense',
    //   'amount':100.65,
    //   'dateExpense':new Date(2025,0,16)
    // },
    // {'title':'Property Insurense',
    //   'amount':100.65,
    //   'dateExpense':new Date(2025,8,16)
    // },
    // {'title':'Health Insurense',
    //   'amount':100.65,
    //   'dateExpense':new Date(2025,9,16)
    // },
    // {'title':'CAr Insurense',
    //   'amount':100.65,
    //   'dateExpense':new Date(2025,10,16)
    // }
  ];
function App() {

  
  const[expenses,setExpenses]=useState(INIT_EXPENSES);//for first time keep INIT_EXPENSES in state


  const newExpenseHandler=(newExpenseData)=>{
  
    //add new data to list also keep existing 
    setExpenses((prevStat)=>{
      return [newExpenseData,...prevStat]
    }
  );


  }

  //we can now pass this newExpenseData to another component - go upward component tree till u meet the component need to pass data
  return (
    <div>
    <NewExpense onNewExpenseArrive = {newExpenseHandler}></NewExpense>
    <Expenses expenses={expenses}></Expenses>
    </div>
  );
}

export default App
