import './App.css'
import ExpenseItem from './components/ExpenseItem';

function App() {

  return (
    <div>
      <p>lets start</p>
      <ExpenseItem title={'Insurense'} expenseAmount={100.65} dateExpense = {new Date(2025,10,16)}/>
    </div>
  );
}

export default App
