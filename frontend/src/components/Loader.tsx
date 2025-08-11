import React from 'react';
import './Loader.css'; // Importing plain CSS

const Loader = () => {
  return (
    <div className="loader-wrapper">
      <div className="card">
        <div className="loader">
          <p className="load">loading</p>
          <div className="words">
            <span className="word">buttons</span>
            <span className="word">Sign Up</span>
            <span className="word">switches</span>
            <span className="word">login</span>
            <span className="word">buttons</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;
