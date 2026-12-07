export default function SectionHead({ id, kicker, title }) {
  return (
    <div className="sec-head">
      <span className="kicker">{kicker}</span>
      <h2 id={id}>{title}</h2>
    </div>
  )
}
