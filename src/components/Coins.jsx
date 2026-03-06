// import React from 'react'
// import{  useState , useEffect} from 'react';

// import { baseUrl } from './baseUrl'; // or use `import baseUrl from './baseUrl'` if default export

// import Loader from './Loader';
// import axios from 'axios';
// const Coins = () => {
//    const [loading, setLoading] = useState(true);
//   const [coins, setCoins] = useState([]);

//   useEffect(() => {
//     const getCoinsData = async () => {
//       try {
//         const { data } = await axios.get(`${baseUrl}/coins/markets?vs_currency=pkr`);

//         console.log(data);
//         setCoins(data);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching exchanges data:', error);
//         setLoading(false);
//       }
//     };  
//     getCoinsData();
//   }, []);
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default Coins

// chat gpt code 


// import React, { useState, useEffect } from 'react';
// import { baseUrl } from './baseUrl'; // or use `import baseUrl from './baseUrl'` if default export
// import Loader from './Loader';
// import axios from 'axios';

// const Coins = () => {
//   const [loading, setLoading] = useState(true);
//   const [coins, setCoins] = useState([]);

//   useEffect(() => {
//     const getCoinsData = async () => {
//       try {
//         const { data } = await axios.get(`${baseUrl}/coins/markets?vs_currency=pkr`);
//         setCoins(data);
//       } catch (error) {
//         console.error('Error fetching coins data:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     getCoinsData();
//   }, []);

//   return (
//     <div>
//       {loading ? (
//         <Loader />
      
//       ) : (
//         <div>
//           {
//             coins.map((coinData,i) => {
//               return(
//  <div className="ex-card" key={coinData.id}>
//                 <div className="image">
//                   <img height="80px" src={coinData.image || coin} alt={coinData.name} />
//                 </div>
//                 <div className="name">{coinData.name}</div>
//                 <div className="price">{coinData.trade_volume_24h_btc.toFixed(0)} </div>
//                 <div className="rank">{coinData.trust_score_rank}</div>
//               </div>
//               )
//             })
              
//           }
//         </div>
//       )}
//     </div>
//   );
// };

// export default Coins;




// import React, { useState, useEffect } from "react";
// import { baseUrl } from "./baseUrl";
// import Loader from "./Loader";
// import axios from "axios";

// const Coins = () => {
//   const [loading, setLoading] = useState(true);
//   const [coins, setCoins] = useState([]);
//   const [currency, setCurrency] = useState("pkr");
//   const [currencySymbol, setCurrencySymbol] = useState("₨");

//   useEffect(() => {
//     const getCoinsData = async () => {
//       try {
//         const { data } = await axios.get(
//           `${baseUrl}/coins/markets?vs_currency=${currency}`
//         );
//         setCoins(data);
//         setCurrencySymbol(currency === "usd" ? "$" : "₨");
//       } catch (error) {
//         console.error("Error fetching coins data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     getCoinsData();
//   }, [currency]);

//   return (
//     <CoinCard coinData = {coinData} i={i} currencySymbol= {currencySymbol}/>
//     <div>
//       {loading ? (
//         <Loader />
//       ) : (
//         <>
//           <div className="btns">
//             <button onClick={() => setCurrency("usd")}>USD</button>
//             <button onClick={() => setCurrency("pkr")}>PKR</button>
//           </div>

//           <div className="coin-container">
//             {coins.map((coinData) => (
//               // <div className="ex-card" key={coinData.id}>
//               //   <div className="image">
//               //     <img height="80px" src={coinData.image} alt={coinData.name} />
//               //   </div>
//               //   <div className="name">{coinData.name}</div>
//               //   <div className="price">
//               //     {currencySymbol} {coinData.current_price.toLocaleString()}
//               //   </div>
//               //   <div className="rank">Rank: {coinData.price_change_percentage_24h}</div>
//               // </div>
//             ))}
//           </div>
//         </>
//       )}
//     </div>
//   );
// };
// const CoinCard=({coinData, i, currencySymbol})=>{
// const profit = coinData.price_change_percentage_24h > 0 ;
// <div className="btns">
//             <button onClick={() => setCurrency("usd")}>USD</button>
//             <button onClick={() => setCurrency("pkr")}>PKR</button>
//           </div>

//           <div className="coin-container">
//             {coins.map((coinData) => (
//               <div className="ex-card" key={coinData.id}>
//                 <div className="image">
//                   <img height="80px" src={coinData.image} alt={coinData.name} />
//                 </div>
//                 <div className="name">{coinData.name}</div>
//                 <div className="price">
//                   {currencySymbol} {coinData.current_price.. toFixed(0) }
//                 </div>
//                 <div style={profit? {color: "green"} : {color : "red"}} className="rank"> {profit ? "+" + coinData.price_change_percentage_24h. toFixed(2) : 
//                 coinData.price_change_percentage_24h. toFixed(2)  }</div>
//               </div>
//             ))}
//           </div>      
// }


// export default Coins;
import React, { useState, useEffect } from "react";
import { baseUrl } from "./baseUrl";
import Loader from "./Loader";
import CoinCard from "./CoinCard"; // Import the component
import axios from "axios";
// import Header from "./Header";
// import {Link} from "react-router-dom";
const Coins = () => {
  const [loading, setLoading] = useState(true);
  const [coins, setCoins] = useState([]);
  const [currency, setCurrency] = useState("pkr");
  const [search, setSearch] = useState("");
  const [currencySymbol, setCurrencySymbol] = useState("₨");

  useEffect(() => {
    const getCoinsData = async () => {
      try {
        const { data } = await axios.get(
          `${baseUrl}/coins/markets?vs_currency=${currency}`
        );
        setCoins(data);
        setCurrencySymbol(currency === "usd" ? "$" : "₨");
      } catch (error) {
        console.error("Error fetching coins data:", error);
      } finally {
        setLoading(false);
      }
    };

    getCoinsData();
  }, [currency]);

  return (
    <div>
      {loading ? (
        <Loader />
      ) : (
        <>
        <div className="search-bar">
          <input type="text"placeholder="Select your Coins" 
          style={{height:"2rem", width:'20rem',position:'absolute',top:"1%",left:"35%" ,paddingLeft:"5px"}}
          onChange={(e)=>setSearch(e.target.value)}/>
        </div>
          <div className="btns">
            <button onClick={() => setCurrency("usd")}>USD</button>
            <button onClick={() => setCurrency("pkr")}>PKR</button>
          </div>

          <div className="coin-container">
            {
  coins
    .filter((data) => {
      if (!search) return true; // Show all coins if search is empty
      return data.name.toLowerCase().includes(search.toLowerCase());
    })
    .map((coin) => (
      <CoinCard
        key={coin.id}
        coinData={coin}
        id={coin.id}
        currencySymbol={currencySymbol}
      />
    ))
}

{/*             
            // coins.filter((data)=>{
            //   if (data == ''){
            //     return data
            //   }else if (data.name.toLowerCase().includes(search.toLowerCase())){
            //     return data
            //   }
            // })
            // .map((coin, i) => (
            //   <CoinCard
            //     key={coin.id}
            //     coinData={coin}
            //     id={coin.id}
            //     currencySymbol={currencySymbol}
            //   />
            // ))} */}
          </div>
        </>
      )}
    </div>
  );
};

export default Coins;
