import { Component } from "react";

export default class Headers extends Component {
  render() {
    return (
        
      <div className="header">
        <div className="header-left">
        <div className="kfc-logo">
        <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="logo"/>
        </div>
          <p>Menu</p>
          <p>Deals</p>
        </div>

        <div className="header-right">
          <img src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg" alt="sign"/>
          <p>Sign in</p>
          <span className="divider"></span>
          <button className="basket"></button>
        </div>
      </div>
    );
  }
}
