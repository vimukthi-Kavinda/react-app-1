import './App.css'
import Expenses from './components/Expenses';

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
    <Expenses expenses={expenses}></Expenses>
  );
}

export default App
