// import Navbar from './components/navbar'

// function App() {
//   return (
//     <div>
//       <Navbar />

//       <div style={{ padding: '40px', fontFamily: 'Segoe UI', color: '#333' }}>
//         <h1>Welcome to NFT India 🎨</h1>
//         <p>This is a platform for Indian NFT artists to showcase and mint their work on Web3.</p>
//       </div>
//     </div>
//   )
// }

// export default App





import WalletConnector from './components/WalletConnector'
import NftCard from './components/nftcard'
import './App.css'

const sampleNfts = [
  {
    name: 'Azuki',
    image: '/azuki.jpg', // use your uploaded sample
    floor: '2.25',
  },
  {
    name: 'Kanpai Pandas',
    image: '/kanpai.jpg',
    floor: '0.88',
  },
  {
    name: 'Checks Originals',
    image: '/checks.png',
    floor: '1.05',
  },
  {
    name: 'Pudgy Penguins',
    image: '/pudgy.png',
    floor: '3.2',
  },
]

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">NFT DEMO</div>
        <WalletConnector />
      </nav>

      <header className="hero">
        <img src="/india.jpg" className="hero-image" />
      </header>

      <div className="card-section">
        {sampleNfts.map((nft, idx) => (
          <NftCard key={idx} {...nft} />
        ))}
      </div>
    </div>
  )
}

export default App
