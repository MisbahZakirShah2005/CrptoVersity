// import React from 'react'
// import { useEffect, useState } from 'react'
// import { baseUrl } from './baseUrl'; 
// import Loader from './Loader'
// import axios from 'axios'
// import { useParams } from 'react-router-dom';
// import coinImage from '../>coin.jpg'

// const CoinDetails = () => {
//   const [coinDetails, setCoinDetails] = useState({});
//   const [loading, setLoading] = useState(true);
//   const { id} = useParams();
//   useEffect(()=>{
//     const getCoinDetails =async()=>{
//       try {
//         const {data} = await axios.get(`${baseUrl}/coins/${id}`)
//         console.log(data);
//         setLoading(false);
//       } catch (error){
// console.log(error);
//         setLoading(false);

//       }
//     }
//     getCoinDetails();
//   },[id])
//   return (
//   {
//     loading ? <Loader /> : <>
//   <div className='coin-detail'>
//   <div className='coin-info'>
//   <div className="time">
//   Last Updated on 2025-01-01 
//   </div>
//   <div className="coin-image">
  
//   <img src={coinImage}alt="" />
//   </div>
//   </div>
//   </div>

//     </>
//   })
// }

// export default CoinDetails




import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { baseUrl } from './baseUrl';
import Loader from './Loader';
import coinImage from '../components/coin.jpg'; 

import './coindetail.css'; // (No leading dot if already correct — double check filename and path)
import CoinChart from './CoinChart'; // ✅ NO curly braces if it's default export

import {BiSolidUpArrow, BiSolidDownArrow} from 'react-icons/bi'; 
import {IoPulseOutline} from 'react-icons/io5'
const CoinDetails = () => {
  const [coinDetails, setCoinDetails] = useState({});
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const [currency, setCurrency] = useState("pkr"); 
  const profit = coinDetails.market_data?.price_change_percentage_24h > 0


  useEffect(() => {
    const getCoinDetails = async () => {
      try {
        const { data } = await axios.get(`${baseUrl}/coins/${id}`);
        console.log(data);
        setCoinDetails(data); 
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false); 
      }
    };

    getCoinDetails();
  }, [id]);

  return (
    loading ? (
      <Loader />
    ) : (
<div className="coin-detail" style={{display: 'flex',justifyContent:'space-evenly'}} >
  <div className="coin-info">
     <div className="btn">
            <button onClick={() => setCurrency("usd")}>USD</button>
            <button onClick={() => setCurrency("pkr")}>PKR</button>
          </div>

    <div className="time">
      Last Updated on {new Date(coinDetails.last_updated).toLocaleString()}
    </div>

    <div className="coin-image">
      <img height={"150px"} src={coinDetails.image?.large || coinImage} alt={coinDetails.name} />
    </div>

    <h2 className="coin-name">
      {coinDetails.name} ({coinDetails.symbol?.toUpperCase()})
    </h2>


   <div className="market-data">
  <p>
    {currency === "usd" ? "$" : "Rs:"}{coinDetails.market_data?.current_price[currency]}
  </p>
  <br />
  <h6 className="market-cap">
    {profit ? <BiSolidUpArrow color="green" /> : <BiSolidDownArrow color="red" />}
    {coinDetails.market_data?.price_change_percentage_24h.toFixed(2)}%
  </h6>
  <br />
  <p>
    <IoPulseOutline color="orange" /> #{coinDetails.market_cap_rank}
  </p>
</div>

        <div className="coin-desc">
      <p dangerouslySetInnerHTML={{ __html: coinDetails.description?.en?.split('. ')[0] + '.' }} />
    </div>

  </div>
 <CoinChart currency={currency} />
</div>
    )
  );
};
export default CoinDetails;
