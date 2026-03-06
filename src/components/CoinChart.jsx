// // ---------mera code--------------------////


// // import React, { useState, useEffect } from 'react';
// // import axios from 'axios';
// // import { baseUrl } from './baseUrl';
// // import { useParams } from 'react-router-dom';

// // import {
// //   Chart as ChartJS,
// //   CategoryScale,
// //   LinearScale,
// //   PointElement,
// //   LineElement,
// //   Title,
// //   Tooltip,
// //   Legend,
// // } from 'chart.js';
// // import { Line } from 'react-chartjs-2';
// // import { BsBorderWidth } from 'react-icons/bs';


// // ChartJS.register(
// //   CategoryScale,
// //   LinearScale,
// //   PointElement,
// //   LineElement,
// //   Title,
// //   Tooltip,
// //   Legend
// // );
// // const CoinChart = ({currency}) => {
// //   const [chartData, setChartData] = useState([]);
// //   const { id } = useParams();
// //   const [days,setDays] = useState(1);
// //   const CoinChartData = async () => {
// //     try {
// //       const { data } = await axios.get(
// //         `${baseUrl}/coins/${id}/market_chart?vs_currency=${currency}&days=${days}`
// //       );
// //       setChartData(data.prices);
// //       // console.log(data.prices);
// //     } catch (error) {
// //       console.error('Error fetching chart data:', error);
// //     }
// //   };

// //   useEffect(() => {
// //     CoinChartData();
// //   }, [id]);

// //   const myData = {
// //     labels: chartData.map((value) =>{
// //      const date = new Date(value[0]);
// //      const time = date.getHours() >12
// //       ? `${date.getHours() - 12}:${date.getMinutes()} PM` : 
// //      `${date.getHours()}:${date.getMinutes()} AM`;
// // return days=== 1 ? time : date.toLocaleDateString();
// //     }),
// //     datasets: [
// //       {
// //         labels: `Price in Past Days ${days}in ${currency}`,
// //         data: chartData.map((value) => value[1]),
// //         borderColor: 'orange',
// //         borderWidth: '3' 
// //   }]
// // };


// // return <div> 
// //     <Line data={myData} options={{
// //       elements: {
// //         point: {
// //         radius:1,
// //         }

// //       }
// //     }} style={{marginTop:"5rem",width:"60rem"}}/> 
// //     </div>

// // }
// // export default CoinChart;



// //------------------------chat gpt ka code ----------------------///
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { baseUrl } from './baseUrl';
import { useParams } from 'react-router-dom'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const CoinChart = ({ currency }) => {
  const [chartData, setChartData] = useState([]);
  const { id } = useParams();
  const [days, setDays] = useState(1); 

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const { data } = await axios.get(
          `${baseUrl}/coins/${id}/market_chart?vs_currency=${currency}&days=${days}`
        );
        setChartData(data.prices);
      } catch (error) {
        console.error('Error fetching chart data:', error);
      }
    };

    fetchChartData();
  }, [id, currency, days]); // currency and days are used in the axios call

  const myData = {
    labels: chartData.map((value) => {
      const date = new Date(value[0]);
      const time =
        date.getHours() > 12
          ? `${date.getHours() - 12}:${date.getMinutes()} PM`
          : `${date.getHours()}:${date.getMinutes()} AM`;
      return days === 1 ? time : date.toLocaleDateString();
    }),
    datasets: [
      {
        labels: `Price in Past ${days} Days in ${currency}`,
        data: chartData.map((value) => value[1]),
        borderColor: 'orange',
        borderWidth: 3,
      },
    ],
  };

  return (
  <div className="coin-chart" style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
    <h2>Coin Chart</h2>


<div style={{ display: "flex", justifyContent: "flex-start", marginTop: "5rem" }}>
  <div style={{ width: "60rem" }}>
      <Line
        data={myData}
        options={{
          elements: {
            point: {
              radius: 1,
            },
          },
        }}
      

        style={{ marginTop: '5rem', width: '60rem' }}
      />
      <div className="btn" style={{marginTop:"30px"}}>
            <button onClick={() => setDays(1)}>24 Hours</button>
            <button onClick={() => setDays(30)}>1 Month</button>
            <button onClick={() => setDays(365)}>1 Year</button>
          </div>

      </div>
    </div>
    </div>
  );
 };

export default CoinChart;