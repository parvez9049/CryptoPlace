import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
import { CoinContext } from '../../Context/CoinContext'
import { Link } from 'react-router-dom'

const Home = () => {

   const {allCoin,currency}=useContext(CoinContext)
   
   const [displayCoin, setDisplayCoin] = useState([])
   const [input, setInput] = useState('')

   useEffect(() => {
    
    setDisplayCoin(allCoin)
     
   }, [allCoin])

   const inputHandler = (event)=>{
      setInput(event.target.value)
      if(event.target.value===''){
        setDisplayCoin(allCoin)
      }
      
   }

   const searchHandler = async (event)=>{
      event.preventDefault();
      const coins= await allCoin.filter((item)=>{
          return item.name.toLowerCase().includes(input.toLowerCase());
      })
      setDisplayCoin(coins)
   }
   
  
  return (
    <div className='home'>
      <div className="hero">
        <h1>Largest <br /> Crypto MarketPlace</h1>
        <p>Welcome to the world's largest cryptocurrency marketplace. Sign up to explore more about crypots.</p>
        <form onSubmit={searchHandler} >
          <input onChange={inputHandler} value={input} list='coinlist' type="text" placeholder='Search Crypto..' required/>

             <datalist id='coinlist'>
              {allCoin.map((item,idx)=>(<option key={idx} value={item.name}/>))}
             </datalist>



          <button type="submit">Search</button>
        </form>
      </div>
     
      <div className="crypto-table">
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p style={{textAlign:'center'}}>24H Chnage</p>
          <p className='market-cap'>Market Cap</p>
        </div>
        {
          displayCoin.slice(0,10).map((item,idx)=>(
            <Link to={`/coin/${item.id}`} className="table-layout" key={idx}>
                <p>{item.market_cap_rank}</p>
                <div>
                  <img src={item.image} alt="" />
                  <p>{item.name +'-' + item.symbol }</p>
                </div>
                <p>{currency.symbol} {item.current_price.toLocaleString()}</p>
                <p className={item.price_change_percentage_24h>0 ? 'green' : 'red'}>
                  {item.price_change_percentage_24h}
                  </p>
                <p className='market-cap'>{currency.symbol} {item.market_cap.toLocaleString()}</p>
            </Link>
          ))
        }
      </div>
    </div>
  )
}

export default Home