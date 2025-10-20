import './Card.css'

//like a container for componentys
function Card(props){

    //{props.childern} this shows the all inside elements(children) of <div>
    //so between divs there are children elements - divs aka card is the wrapper of children(whoevre needed to be wrapped)

    //when adding styling.. we need to add cards stylings also need to set that card using place's stylings
    //there fore
    const styleing = 'card '+props.className; //adding component card stylings and that Card wrappers appling additional stylings
    //ex : <Card className='expense-item'> 
    return (<div className={styleing}>{props.children}</div>);


}
export default Card;