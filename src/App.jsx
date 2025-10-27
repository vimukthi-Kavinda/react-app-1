import './App.css'
import Expenses from './components/Expenses';
import NewExpense from './components/NewExpense'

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


  const newExpenseHandler=(newExpenseData)=>{
    console.log("From App.js")
    console.log(newExpenseData);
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
