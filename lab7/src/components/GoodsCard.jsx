function GoodsCard({ photo, name, price }) {
  return (
    <article className="goods-card">
      <img src={photo} alt={name} width={120} height={120} />
      <h3>{name}</h3>
      <p>Ціна: {price} грн</p>
    </article>
  )
}

export default GoodsCard
