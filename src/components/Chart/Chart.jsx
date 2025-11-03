import "./Chart.css"
import "./ChartBar"
import ChartBar from "./ChartBar";

const Chart =(props)=>{

    //find the max value of prop datapoints
    const valueArr = props.dataPoints.map(dp=>dp.value);
    const maxVal = Math.max(...valueArr);


    //dataPOints is a prop variable (array) set to Chart componant
    return (<div className="chart">{
        props.dataPoints.map(dp=> 
        <ChartBar key = {dp.label}
        value={dp.value}
        max = {maxVal}
        label = {dp.label}/>)
    }</div>);


};

export default Chart;