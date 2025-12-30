import { Component } from "react";

export default class Cards extends Component {
  render() {
    return (
      <div className="offers-container">
      
        <h2 className="offers-title">Save More as you order</h2>
        <div className="offers-row">
          <div className="offer-card">
            <img
              src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xs/CHKZINGER.jpg?ver=75.87"
              alt="offer"
            />
            <div className="offer-content">
              <h3>Free Classic Zinger</h3>
              <p>Min. Order Value 499</p>
              <u>View Details</u>
              <button>Apply Offer</button>
            </div>
          </div>

          <div className="offer-card">
            <img
              src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=75.87"
              alt="offer"
            />
            <div className="offer-content">
              <h3>2 PC HOT & CRISPY @ ₹99</h3>
              <p>Min. Order Value 499</p>
              <u>View Details</u>
              <button>Apply Offer</button>
            </div>
          </div>

         
          <div className="offer-card">
            <img
              src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/lg/BIGSAVE.jpg?ver=75.87"
              alt="offer"
            />
            <div className="offer-content">
              <h3>Up to ₹100 OFF</h3>
              <p>Min. Order Value 699</p>
              <u>View Details</u>
              <button>Apply Offer</button>
            </div>
          </div>

          
          <div className="offer-card">
            <img
              src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/PHP75.jpg?ver=75.87"
              alt="offer"
            />
            <div className="offer-content">
              <h3>₹75 OFF</h3>
              <p>Min. Order Value 599</p>
              <u>View Details</u>
              <button>Apply Offer</button>
            </div>
          </div>

        </div>
      </div>
    );
  }
}
