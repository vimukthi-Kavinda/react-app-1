import './ChartBar.css'

const ChartBar = (props)=>{

    //calculate fill height base on props of ChartBar
    let barFillHeight =props.max>0?Math.round((props.value/props.maxValue)*100)+'%':'0%';
    

    //set calculated barFillHeight as a dynamic css style object
    return (<div className='chart-bar'>
        <div className='chart-bar__inner'>
            <div className='chart-bar__fill' style={{height:barFillHeight}}></div>
        </div>
        <div className='chart-bar__label'>{props.label}</div>

    </div>);
}

 export default ChartBar;