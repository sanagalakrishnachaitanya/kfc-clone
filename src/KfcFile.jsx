import React from "react";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import Fotter from "./components/Fotter";
export default class extends React.Component{
    render(){
        return <>
            <Navbar/>
            <Menu></Menu>
            <Fotter></Fotter>
        </>
    }
}