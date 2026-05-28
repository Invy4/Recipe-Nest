import { Link } from "react-router";
import "./index.css";
import Header from "../Header";

const NotFound = () => (
  <>
    <Header />
    <div className="not-found-page">
      <img
        src="https://static.vecteezy.com/system/resources/thumbnails/023/152/240/original/delivery-break-404-error-animation-fast-food-restaurant-worker-empty-state-4k-concept-footage-with-alpha-channel-transparency-colorful-page-not-found-flash-message-for-ui-ux-web-design-video.jpg"
        alt="not found"
        className="not-found-image"
      />
      <h1>Page Not Found</h1>
      <Link to="/" className="not-found-link">
        Go Home
      </Link>
    </div>
  </>
);

export default NotFound;
