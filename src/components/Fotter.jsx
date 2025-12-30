// import React from "react"
// import { footerData } from "../data"
// export default class Fotter extends React.Component{
//     render(){
//         return<>
//             {/* <footer>
//                 <p>© 2025 KFC </p>
//                 <p>For Educational Purpose Only</p>
//         </footer> */}

//         <fotter>
//             {}
//         </fotter>
//         </>
//     }
// }

import React from "react";
import { footerData } from "../data";

export default class Footer extends React.Component {
    render() {
    return (
    <footer className="footer">

    
        <div className="footer-brand">
            <img src={footerData.brand.logo} alt="KFC Logo" />
            <h2>{footerData.brand.name}</h2>
        </div>

        
        <div className="footer-columns">
            {footerData.columns.map((col, index) => (
            <div key={index} className="footer-column">
                <h4>{col.heading}</h4>
                <ul>
                {col.links.map((link, i) => (
                    <li key={i}>{link}</li>
                ))}
                </ul>
            </div>
            ))}
        </div>

        
        <div className="footer-social">
            {footerData.socialLinks.map((social, index) => (
            <span key={index}>{social.name}</span>
            ))}
        </div>

        {/* COPYRIGHT */}
        <p className="footer-copy">
            {footerData.copyright}
        </p>

        </footer>
    );
    }
}
