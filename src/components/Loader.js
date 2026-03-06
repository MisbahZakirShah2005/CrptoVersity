import React from 'react';
import { ColorRing } from 'react-loader-spinner';
// import { Rings } from 'react-loader-spinner'; // or similar


const Loader = () => {
  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>
      <ColorRing
  visible={true}
  height="100"
  width="100"
  ariaLabel="color-ring-loading"
  wrapperStyle={{}}
  wrapperClass="color-ring-wrapper"
  colors={['#e15b64', '#f47e60', '#f8b26a', '#abbd81', '#849b87']}
  />
    </div>
  );
};

// Ensure Header is defined or imported if needed
// import Header from './Header'; // Uncomment and adjust the path if Header is a separate component

export default Loader;

