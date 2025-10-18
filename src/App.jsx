import './App.css'
import ExpenseItem from './components/ExpenseItem';

function App() {

  const expenses = [
    {'title':'Insurense',
      'amount':100.65,
      'dateExpense':new Date(2025,0,16)
    },
    {'title':'Property Insurense',
      'amount':100.65,
      'dateExpense':new Date(2025,8,16)
    },
    {'title':'Health Insurense',
      'amount':100.65,
      'dateExpense':new Date(2025,9,16)
    },
    {'title':'CAr Insurense',
      'amount':100.65,
      'dateExpense':new Date(2025,10,16)
    }
  ];



  return (
    <div>
      <p>lets start</p>
      <ExpenseItem title={expenses[0].title} expenseAmount={expenses[0].amount} dateExpense = {expenses[0].dateExpense}/>
      <ExpenseItem title={expenses[1].title} expenseAmount={expenses[1].amount} dateExpense = {expenses[1].dateExpense}/>
      <ExpenseItem title={expenses[2].title} expenseAmount={expenses[2].amount} dateExpense = {expenses[2].dateExpense}/>
      <ExpenseItem title={expenses[3].title} expenseAmount={expenses[3].amount} dateExpense = {expenses[3].dateExpense}/>

    </div>
  );
}

export default App
