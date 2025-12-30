import React from "react";
export default class Navbar extends React.Component{
    render(){
        return<>
        <aside>
    Allow location access for local store menu and promos
    <button>Set Location</button>
</aside>
{/* ================================== */}
    <header>
    <h1>KFC</h1>
    <nav>
        <a href="#">Menu</a>
        <a href="#">Deals</a>
        <a href="#">Sign In</a>
    </nav>
</header>

{/* ============================== */}
        <section class="hero">
    LET’S ORDER FOR DELIVERY, PICK UP, OR DINE-IN
</section>
        </>
    }
}