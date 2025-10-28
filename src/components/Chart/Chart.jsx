import "./Chart.css"
import "./ChartBar"
import ChartBar from "./ChartBar";

const Chart =(props)=>{

    //dataPOints is a prop variable (array) set to Chart componant
    return (<div className="chart">{
        props.dataPoints.map(dp=> 
        <ChartBar key = {dp.label}
        value={dp.value}
        maxValue = {null}
        label = {dp.label}/>)
    }</div>);


};

export default Chart;