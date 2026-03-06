
// // // import React from 'react'

// // // const Exchanges = () => {
// // //   return (
// // //     <div>
      
// // //     </div>
// // //   )
// // // }

// // // export default Exchanges
// // import React from 'react';

// // const Exchanges = () => {
// //   return (
// //  <>
// //  <Header>
// //   <div>
// // Exchanges</div>

// //  </Header>
// //  </>
// //   );
// // };

// // // export default Exchanges;



// import React,{useEffect, useState} from 'react';
// import axios from 'axios';
// import {baseUrl} from './baseUrl';
// import Header from './Header.jsx';
// import Loader from './Loader.js';
// import coin from '../components/coin.jpg';
// import './Exchanges.css';
// const Exchanges = () => {
//   const [loading, setLoading]=useState(true)
  
//   const [, setEXchanges]= useState([])
//   // const url = 'https://api.coingecko.com/api/v3/exchanges'; 
//   useEffect(() => {
//     const getExchangesData = async () => {
//       try {

//         const { data } = await axios.get(`${baseUrl}/exchanges`);
//         console.log(data);
//         setEXchanges(data);
//       } catch (error) {
//         console.error('Error fetching exchanges data:', error);
//         setLoading(false);
//       }
//     };
//     getExchangesData();
//   }, []);
//   return (
//     <>
//     {
//       loading ?<Loader/>:<> 
//    <Header/>
   
//       <div>
// <div className="ex-card">
//   <div className="image">
// <img height = {"80px"}src={coin} alt="" />
//   </div>
//   <div className="name">
// Etherum
//   </div>
//   <div className="price">
// 120000
//   </div>
//   <div className="rank">
// 9
//   </div>
// </div>
//       </div>
//       </>

//     }

//     </>
//   );
// };

// export default Exchanges;










// chat pgt wala code 
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { baseUrl } from './baseUrl';
import Header from './Header.jsx';
import Loader from './Loader.js';
import coin from '../components/coin.jpg';
import './Exchanges.css';

const Exchanges = () => {
  const [loading, setLoading] = useState(true);
  const [exchanges, setExchanges] = useState([]);

  useEffect(() => {
    const getExchangesData = async () => {
      try {
        const { data } = await axios.get(`${baseUrl}/exchanges`);

        console.log(data);
        setExchanges(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching exchanges data:', error);
        setLoading(false);
      }
    };
    getExchangesData();
  }, []);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <Header />
          <div>
            {exchanges.map((exchange) => (
              <div className="ex-card" key={exchange.id}>
                <div className="image">
                  <img height="80px" src={exchange.image || coin} alt={exchange.name} />
                </div>
                <div className="name">{exchange.name}</div>
                <div className="price">{exchange.trade_volume_24h_btc.toFixed(0)} BTC</div>
                <div className="rank">{exchange.trust_score_rank}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default Exchanges;
