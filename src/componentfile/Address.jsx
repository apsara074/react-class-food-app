import { Component } from "react";

export default class Address extends Component {
  render() {
    return (
      <div id="kfc-banner-image">
        <img src="https://online.kfc.co.in/static/media/Search_Pin.e88a4d93.svg" alt="Location Icon"/>
        <p>Allow location access for local store menu and promos</p>
        <button className="loc">Set Location</button>
      </div>
    );
  }
}
