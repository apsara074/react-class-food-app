import { Component } from "react";


export default class Footer extends Component {
  render() {
    const footerLinks = [
      { title: "Legal",links: ["Terms and Conditions", "Privacy Center", "Disclaimer", "Caution Notice"]},
      {title: "KFC India",links: ["About KFC", "KFC Care", "Careers", "Our Golden Past"]},
      {title: "KFC Food",links: ["Menu", "Order Lookup", "Gift Card", "Nutrition & Allergen"]},
      {title: "Support",links: ["Get Help", "Contact Us", "KFC Feedback", "Find A KFC"]}];

    return (
      <footer className="footer">
        <div className="footer-logo">
          <img
            src="https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill"
            alt="KFC Logo"
          />
        </div>

        <div className="footer-links">
          {footerLinks.map((section, index) => (
            <ul key={index}>
              <li className="title">{section.title}</li>
              {section.links.map((link, i) => (
                <li key={i}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="footer-apps">
          <div className="find-kfc">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/6qgKpWUOIsrIiazhk3cdmF/d60b4c20be69bab1f939bf33348b67e9/Find_KFC.svg?h=15&w=11&fm=webp&fit=fill"
              alt="Find KFC"
            />
            <a href="#">Find A KFC</a>
          </div>
          <div className="app-store">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/6BdZsyjLn64c06uCIE73d1/fb530f5d5231533b049463f6c7e8a2b1/google_play.svg?h=90&w=266&fm=webp&fit=fill"
              alt="Google Play"
            />
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/em3mcMuAdXWlgucSJiTbS/d3ae7e51ed101d829e459355e255c47f/apple.svg?h=90&w=266&fm=webp&fit=fill"
              alt="Apple Store"
            />
          </div>
        </div>

       
        <div className="footer-bottom">
          <p>Copyright © KFC Corporation 2025. All rights reserved.</p>
          <div className="social">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/4ZHyPA2EeaoP3aqtNDriBA/463462a9c27b0aa585e12b21ce3766e0/Social_Insta_White.svg?h=60&w=60&fm=webp&fit=fill"
              alt="Instagram"
            />
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/dKiu2meLcfz2DNwsg7nZw/7194830b1ba6f25b158a23d6b2c4752c/Social_Facebook_White.svg?h=60&w=60&fm=webp&fit=fill"
              alt="Facebook"
            />
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/78z9x0WwdkdXwGVK726EKX/6599ca34ec88e2a6f46d7d94ed85a8ad/Social_Twitter_White.svg?h=60&w=60&fm=webp&fit=fill"
              alt="Twitter"
            />
          </div>
        </div>
      </footer>
    );
  }
}
