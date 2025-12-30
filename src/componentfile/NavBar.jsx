import { Component } from "react";

export default class NavBar extends Component {
  render() {
    return (
      <div className="order-bar">
        <div className="headBottom">
          LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN
        </div>
        <button className="click">
          <span>Start Order</span>
        </button>
      </div>
    );
  }
}
