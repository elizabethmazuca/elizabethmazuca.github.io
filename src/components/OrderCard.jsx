import './OrderCard.css'

// Joke online-order card for the Titan Rover case study: yet another camera
// arriving that the UI now has to make room for
export default function OrderCard() {
  return (
    <div className="order-card">
      <div className="order-card__head">
        <div className="order-card__meta">
          <span className="order-card__label">Order placed</span>
          <span className="order-card__value">March 16, 2026</span>
        </div>
        <div className="order-card__meta">
          <span className="order-card__label">Total</span>
          <span className="order-card__value">$expensive</span>
        </div>
        <div className="order-card__meta">
          <span className="order-card__label">Ship to</span>
          <span className="order-card__value order-card__value--link">
            A genius UX Designer
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </div>
      </div>

      <div className="order-card__body">
        <p className="order-card__status">Arriving March 18 !!</p>
        <p className="order-card__note">Good luck putting all this in the UI...</p>

        <div className="order-card__item">
          <img className="order-card__photo" src="/images/work/titan-rover/usb-camera.png" alt="Small black USB camera module on a circuit board" />
          <div className="order-card__details">
            <p className="order-card__title">
              720P USB 2.0 UVC Camera with 120° DFOV for Raspberry Pi, Jetson Nano, Embedded Hardware??? (whatever that is)
            </p>
            <p className="order-card__return">Return or replace items: Eligible through April 17, 2026</p>
            <div className="order-card__actions">
              <span className="order-card__btn order-card__btn--primary">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {/* Two circular arrows with a small shopping bag sitting clear inside them */}
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                  <path d="M8 16H3v5" />
                  <rect x="9.25" y="11" width="5.5" height="4.5" rx="0.8" />
                  <path d="M10.75 11v-.75a1.25 1.25 0 0 1 2.5 0V11" />
                </svg>
                Buy it again
              </span>
              <span className="order-card__btn">View your item</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
