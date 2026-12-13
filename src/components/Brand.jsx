export default function Brand({ signature = false }) {
  return (
    <span className={`brand ${signature ? 'brand-signature' : 'brand-header'}`} aria-hidden="true">
      <img
        className="brand-monogram"
        src="/brand/la-monogram.svg"
        width="184"
        height="56"
        alt=""
        decoding="async"
      />
    </span>
  )
}
