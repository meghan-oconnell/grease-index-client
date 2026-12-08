import { Link } from "react-router";

export default function Footer() {
  return (
    <footer>
      <Link to="/about">About</Link>
      <Link to="/about#flagging">What happens to flagged posts?</Link>
      <Link to="/about#support">Contact Support</Link>
    </footer>
  );
}
