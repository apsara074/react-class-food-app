import { Component } from "react";
import Address from "./Address";
import Headers from "./Headers";
import NavBar from "./NavBar";


export default class StickyHeader extends Component {
  render() {
    return (
      <div className="sticky-wrapper">
        <Address />
        <hr className="horizontal" />
        <Headers />
        <NavBar />
       
      </div>
    );
  }
}
