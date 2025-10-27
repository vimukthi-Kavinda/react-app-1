import './NewExpense.css'
import ExpenseForm from './ExpenseForm';
function NewExpense(props){

    const expenseFormSubmitHandler = (submittedData) =>{
        const alteredSubmittedData = {
            ...submittedData,
            id:Math.random().toString()
        };
        //console.log(alteredSubmittedData);
        props.onNewExpenseArrive(alteredSubmittedData);
    };

    //child to parent data pass
    //now ExpenseForm got a prop(function with param) as onSaveOnExpenseForm - set via child prop
    //onSaveOnExpenseForm function calls expenseFormSubmitHandler with set params
    return (<div className='new-expense'>
        
        <ExpenseForm onSaveOnExpenseForm = {expenseFormSubmitHandler}></ExpenseForm>
    </div>);

}

export default NewExpense;