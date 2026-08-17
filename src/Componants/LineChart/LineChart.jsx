import React, { useEffect, useState } from 'react'
import './LineChart.css'
import Chart from 'react-google-charts'


const LineChart = ({historicalData}) => {
  
  const [data, setData] = useState([['Date','Prices']])


  if(historicalData){
    useEffect(() => {
    let dataCopy=[['Data','Prices']];
    if(historicalData.prices){
      historicalData.prices.map((item)=>{
        dataCopy.push([`${new Date(item[0])}`,item[1]])
      })

    }
    setData(dataCopy)
   
  }, [historicalData])
  }

  
  

  return (
    <Chart
      chartType='LineChart'
      data={data}
      height='100%'
      legendToggle
    />
  )
}

export default LineChart