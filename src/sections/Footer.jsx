import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <p className="text-white-50 text-sm">
            Pratyush Deoghare · NIT Silchar · EE + AI/ML
          </p>
        </div>

        <div className="socials">
          {socialImgs.map((socialImg, index) => (
            <a
              key={index}
              href={socialImg.link}
              target="_blank"
              rel="noopener noreferrer"
              className="icon hover:scale-110 transition-transform duration-200"
              aria-label={socialImg.name}
            >
              <img src={socialImg.imgPath} alt={socialImg.name} />
            </a>
          ))}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end text-white-50 text-sm">
            © {new Date().getFullYear()} Pratyush Deoghare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;