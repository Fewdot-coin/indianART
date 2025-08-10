import './NftCard.css'

export default function NftCard({ image, name, floor }) {
  return (
    <div className="nft-card">
      <img src={image} alt={name} className="nft-image" />
      <div className="nft-info">
        <h4>{name}</h4>
        <p>Floor: {floor} Ξ</p>
      </div>
    </div>
  )
}
