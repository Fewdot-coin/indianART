import WalletConnector from './WalletConnector'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">NFT India</div>
      <WalletConnector />
    </nav>
  )
}
