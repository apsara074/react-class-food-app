import { Component } from "react";
import StickyHeader from "./componentfile/StickyHeader";
import Banner from "./componentfile/Banner";
import Cards from "./componentfile/Cards";
import Footer from "./componentfile/Footer";
export default class CompoRemo extends Component{
    render(){
        return <>
        <StickyHeader/>
        <Banner/>
        <Cards/>
        <Footer/>

        </>
    }
}