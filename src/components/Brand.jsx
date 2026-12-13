export default function Brand({ signature = false }) {
  return (
    <span className={`brand ${signature ? 'brand-signature' : 'brand-header'}`} aria-hidden="true">
      <img
        className="brand-monogram"
        src="/brand/la-monogram.svg"
        width="136"
        height="72"
        alt=""
        decoding="async"
      />
      <span className="brand-name">
        La<span className="brand-accent">í</span>sa
        <span className="brand-lastname">Albuquerque</span>
      </span>
    </span>
  )
}
