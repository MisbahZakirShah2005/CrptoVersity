
import React from 'react'
import { Link } from 'react-router-dom';
const CoinCard = ({ coinData, currencySymbol,id }) => {
  const profit = coinData.price_change_percentage_24h > 0;

  return (
  <Link to ={`/coins/${id}`} style={{color:"white", textDecoration: "none" }}>
      <div className="ex-card" key={coinData.id}>
      <div className="image">
        <img height="80px" src={coinData.image} alt={coinData.name} />
      </div>
      <div className="name">{coinData.name}</div>
      <div className="price">
        {currencySymbol} {coinData.current_price.toFixed(0)}
      </div>
      <div
        className="rank"
        style={{ color: profit ? "green" : "red" }}
      >
        {profit ? "+" : ""}
        {coinData.price_change_percentage_24h.toFixed(2)}%
      </div>
    </div>

  
  </Link>
  );
};

export default CoinCard;
