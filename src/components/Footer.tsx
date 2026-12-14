import SocialMediaBtns from "./SocialMediaBtns";

export default function Footer() {
    return (
        <div className="footer">
            <p>Built with 
                <span className="footer-heart" aria-hidden="true">♥️</span> 
                 by damek.net</p>
            <SocialMediaBtns />
        </div>
    );
}
