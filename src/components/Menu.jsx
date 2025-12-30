import React from "react"
import {offerGridData,menuCardData} from "../data"
export default class Menu extends React.Component{
    render(){
        return <>
                <main>

{/* <!-- BROWSE MENU --> */}
<section class="browse">
    <h2>BROWSE MENU CATEGORIES</h2>

    <div class="browse-grid">

        <article class="featured">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill"/>
            <p>EPIC BUCKET OF THE DAY</p>
        </article>

        {/* <article class="menu-card">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill"/>
            <p>GOLD EDITION</p>
        </article>

        <article class="menu-card">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill"/>
            <p>BOX MEALS</p>
        </article>

        <article class="menu-card">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill"/>
            <p>VARIETY BUCKETS</p>
        </article>

        <article class="menu-card">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill"/>
            <p>VEG</p>
        </article>

        <article class="menu-card">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill"/>
            <p>CHICKEN BUCKETS</p>
        </article>

        <article class="menu-card">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill"/>
            <p>BURGERS</p>
        </article>

        <article class="menu-card">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill"/>
            <p>SNACKS</p>
        </article>

        <article class="menu-card">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill"/>
            <p>RICE BOWLS</p>
        </article>

        <article class="menu-card">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill"/>
            <p>BEVERAGES & DESSERTS</p>
        </article> */}

{/* *************************************************************************** */}

            {menuCardData.map(card => (
                <article className="menu-card" key={card.id}>
                    <img src={card.image} alt={card.title} />
                    <p>{card.title}</p>
                </article>
            ))
            }



        <article class="view-all">
            <span>it's finger lickin’ good</span>
            <a href="#">View All Menu →</a>
        </article>

    </div>
</section>

{/* <!-- OFFERS --> */}
<section class="offers">
    <h2>SAVE MORE AS YOU ORDER</h2>

    <div class="offer-grid">

        {/* <article class="offer-card">
            <div class="offer-top">OFFER</div>
            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87"/>
            <h3>FREE CLASSIC ZINGER</h3>
            <p>Min Order ₹499</p>
            <button>Apply Offer</button>
        </article>

        <article class="offer-card">
            <div class="offer-top">HOT DEAL</div>
            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=75.87"/>
            <h3>2 PC HOT & CRISPY @ ₹99</h3>
            <p>Min Order ₹499</p>
            <button>Apply Offer</button>
        </article>

        <article class="offer-card">
            <div class="offer-top">UPTO</div>
            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/BIGSAVE.jpg?ver=75.87"/>
            <h3>₹100 OFF</h3>
            <p>Min Order ₹699</p>
            <button>Apply Offer</button>
        </article>

        <article class="offer-card">
            <div class="offer-top">SAVE</div>
            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/PHP75.jpg?ver=75.87"/>
            <h3>₹70 OFF</h3>
            <p>No Min Order</p>
            <button>Apply Offer</button>
        </article>
        <article class="offer-card">
            <div class="offer-top">SAVE</div>
            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/FREERPC.jpg?ver=75.87"/>
            <h3>₹120 OFF</h3>
            <p>Min Order 399</p>
            <button>Apply Offer</button>
        </article>
        <article class="offer-card">
            <div class="offer-top">SAVE</div>
            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/KFC50B.jpg?ver=75.87"/>
            <h3>DELIVERY CUPON</h3>
            <p>UP TO RS 100 OFF</p>
            <button>Apply Offer</button>
        </article> */}

                        {/* OR */}

            {/* By using props property */}

        {offerGridData.map(offer => (

        <article className="offer-card" key={offer.id}>
            <div className="offer-top">{offer.tag}</div>
            <img src={offer.image} alt={offer.title} />
            <h3>{offer.title}</h3>
            <p>{offer.condition}</p>
            <button>{offer.buttonText}</button>
        </article>
    ))
    }

    </div>
</section>

</main>


        </>
    }
}