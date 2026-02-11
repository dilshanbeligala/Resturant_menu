import { useState, useEffect } from 'react'
import './Checkout.css'

interface CheckoutProps {
  total: number
  itemCount: number
  onBack: () => void
  onComplete: (orderType: string, phone: string) => void
}

type OrderStatus = 'placed' | 'preparing' | 'ready' | 'served'

function Checkout({ total, itemCount, onBack, onComplete }: CheckoutProps) {
  const [step, setStep] = useState<'select' | 'confirm' | 'success' | 'tracking' | 'complete'>('select')
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway' | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [tableNumber, setTableNumber] = useState('')
  const [buzzerNumber, setBuzzerNumber] = useState<number>(0)
  const [orderStatus, setOrderStatus] = useState<OrderStatus>('placed')
  const [orderId, setOrderId] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const subtotal = total / 1.05
  const tax = total - subtotal

  const validatePhone = (value: string): boolean => {
    const cleaned = value.replace(/\D/g, '')
    
    if (cleaned.length < 10) {
      setPhoneError('Phone number must be at least 10 digits')
      return false
    }
    
    if (cleaned.length > 15) {
      setPhoneError('Phone number is too long')
      return false
    }
    
    setPhoneError('')
    return true
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const formatted = value.replace(/[^\d\s+()-]/g, '')
    setPhone(formatted)
    
    if (formatted.length > 0) {
      validatePhone(formatted)
    } else {
      setPhoneError('')
    }
  }

  const handleOrderTypeSelect = (type: 'dine-in' | 'takeaway') => {
    setOrderType(type)
    setStep('confirm')
  }

  const handleBackToSelect = () => {
    setStep('select')
  }

  const handleComplete = async () => {
    if (!orderType) return
    if (!name.trim()) return
    if (!phone.trim()) {
      setPhoneError('Phone number is required')
      return
    }
    if (!validatePhone(phone)) return
    if (orderType === 'dine-in' && !tableNumber) return

    setIsProcessing(true)
    
    setTimeout(() => {
      const randomBuzzer = Math.floor(Math.random() * 99) + 1
      const randomOrderId = `#${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      setBuzzerNumber(randomBuzzer)
      setOrderId(randomOrderId)
      setIsProcessing(false)
      setStep('success')
      
      setTimeout(() => {
        setStep('tracking')
        simulateOrderProgress()
      }, 3000)
    }, 1500)
  }

  const simulateOrderProgress = () => {
    setTimeout(() => setOrderStatus('preparing'), 5000)
    setTimeout(() => setOrderStatus('ready'), 15000)
    if (orderType === 'dine-in') {
      setTimeout(() => setOrderStatus('served'), 20000)
    }
  }

  const handleFinishOrder = () => {
    onComplete(orderType!, phone)
  }

  useEffect(() => {
    if (orderStatus === 'served' || (orderType === 'takeaway' && orderStatus === 'ready')) {
      setTimeout(() => {
        setStep('complete')
      }, 2000)
    }
  }, [orderStatus, orderType])

  const isFormValid = 
    orderType !== null && 
    name.trim().length > 0 &&
    phone.trim().length >= 10 && 
    !phoneError &&
    (orderType === 'takeaway' || (orderType === 'dine-in' && tableNumber !== ''))

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <button className="back-btn" onClick={step === 'select' ? onBack : step === 'confirm' ? handleBackToSelect : onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12l7 7M5 12l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="checkout-brand">
          <h1>Hungry?</h1>
          <p>Let's Eat Something Delicious 😊</p>
        </div>
        <button className="home-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {step === 'select' && (
        <div className="checkout-content">
          <div className="checkout-icon">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="40" r="38" stroke="#DB5106" strokeWidth="4"/>
              <path d="M25 40h30M40 25v30" stroke="#DB5106" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </div>

          <h2 className="checkout-title">Choose Order Type</h2>
          <p className="checkout-subtitle">Select how you'd like to enjoy your meal today</p>

          <div className="order-types">
            <div 
              className="order-type-card"
              onClick={() => handleOrderTypeSelect('dine-in')}
            >
              <div className="order-type-image dine-in-bg">
                <div className="order-type-icon">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <rect x="8" y="20" width="32" height="20" rx="2" stroke="currentColor" strokeWidth="2.5"/>
                    <circle cx="16" cy="30" r="1.5" fill="currentColor"/>
                    <circle cx="24" cy="30" r="1.5" fill="currentColor"/>
                    <circle cx="32" cy="30" r="1.5" fill="currentColor"/>
                    <path d="M12 20V16a2 2 0 012-2h20a2 2 0 012 2v4" stroke="currentColor" strokeWidth="2.5"/>
                    <path d="M18 14V10M30 14V10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              <div className="order-type-content">
                <h3>Dine-In</h3>
                <p>Enjoy your meal at our cozy restaurant</p>
              </div>
            </div>

            <div 
              className="order-type-card"
              onClick={() => handleOrderTypeSelect('takeaway')}
            >
              <div className="order-type-image takeaway-bg">
                <div className="order-type-icon">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <path d="M10 16l4-8h20l4 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10 16v20a4 4 0 004 4h20a4 4 0 004-4V16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M18 24h12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    <circle cx="24" cy="32" r="2" fill="currentColor"/>
                  </svg>
                </div>
              </div>
              <div className="order-type-content">
                <h3>Takeaway</h3>
                <p>Pick up and enjoy your food anywhere</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 'confirm' && (
        <div className="checkout-content">
          <h2 className="checkout-title">
            {orderType === 'dine-in' ? 'Dine-in Confirmation' : 'Takeaway Confirmation'}
          </h2>
          <p className="checkout-subtitle">
            {orderType === 'dine-in' 
              ? 'Please verify your table and contact details before confirming.'
              : 'Please verify your contact details before confirming.'}
          </p>

          <div className="confirmation-cards">
            {orderType === 'dine-in' && (
              <div className="info-card">
                <div className="info-card-header">
                  <span className="info-label">YOUR LOCATION</span>
                  <div className="info-icon">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                      <rect x="12" y="20" width="24" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="18" cy="28" r="1" fill="currentColor"/>
                      <circle cx="24" cy="28" r="1" fill="currentColor"/>
                      <circle cx="30" cy="28" r="1" fill="currentColor"/>
                      <path d="M16 20V16a2 2 0 012-2h12a2 2 0 012 2v4" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                </div>
                
                <div className="table-grid">
                  {Array.from({ length: 20 }, (_, i) => i + 1).map(num => (
                    <button
                      key={num}
                      className={`table-grid-item ${tableNumber === String(num) ? 'selected' : ''}`}
                      onClick={() => setTableNumber(String(num))}
                    >
                      <span className="table-number">{num}</span>
                    </button>
                  ))}
                </div>
                
                {tableNumber && (
                  <p className="table-location">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 14s6-5.686 6-9a6 6 0 10-12 0c0 3.314 6 9 6 9z" stroke="#DB5106" strokeWidth="1.5"/>
                      <circle cx="8" cy="5" r="2" stroke="#DB5106" strokeWidth="1.5"/>
                    </svg>
                    Table {tableNumber} - Ground Floor, Window Side
                  </p>
                )}
              </div>
            )}

            <div className="info-card">
              <div className="info-card-header">
                <span className="info-label">CUSTOMER INFO</span>
                <div className="info-icon">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="16" r="8" stroke="currentColor" strokeWidth="2"/>
                    <path d="M8 40c0-8.837 7.163-16 16-16s16 7.163 16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <div className="input-wrapper">
                  <svg className="input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 10a4 4 0 100-8 4 4 0 000 8zM3 18a7 7 0 0114 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Phone Number</label>
                <div className={`input-wrapper ${phoneError ? 'error' : ''} ${phone && !phoneError ? 'valid' : ''}`}>
                  <svg className="input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <input
                    type="tel"
                    className="text-input"
                    placeholder="+94 XX XXX XXXX"
                    value={phone}
                    onChange={handlePhoneChange}
                    maxLength={20}
                  />
                  {phone && !phoneError && (
                    <svg className="valid-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="9" fill="#10b981"/>
                      <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                {phoneError && <p className="input-error">{phoneError}</p>}
              </div>
            </div>
          </div>

          <button 
            className={`complete-order-btn-checkout ${isProcessing ? 'processing' : ''}`}
            onClick={handleComplete}
            disabled={!isFormValid || isProcessing}
          >
            {isProcessing ? (
              <>
                <span className="spinner"></span>
                Processing...
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M16 6L7.5 14.5 4 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                CONFIRM ORDER
              </>
            )}
          </button>

          <div className="order-summary">
            <div className="summary-item">
              <span>Items</span>
              <span>{itemCount}</span>
            </div>
            <div className="summary-item">
              <span>Total Amount</span>
              <span className="amount">Rs.{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}

      {step === 'success' && (
        <div className="checkout-content success-content">
          <div className="success-icon">
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="48" stroke="#10b981" strokeWidth="4"/>
              <path d="M30 50l15 15 25-30" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <h2 className="success-title">Order Placed Successfully</h2>
          <p className="success-subtitle">Please verify your table and contact details before confirming.</p>

          <div className="success-cards">
            <div className="buzzer-card">
              <span className="buzzer-label">YOUR BUZZER</span>
              <div className="buzzer-number-display">
                <div className="buzzer-icon">
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                    <path d="M30 10v5M30 45v5M15 20l-3.5-3.5M48.5 16.5L45 20M10 30h5M45 30h5M15 40l-3.5 3.5M48.5 43.5L45 40" stroke="#666" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="30" cy="30" r="12" stroke="#DB5106" strokeWidth="3"/>
                    <circle cx="30" cy="30" r="8" fill="#DB5106"/>
                  </svg>
                </div>
                <div className="buzzer-number">{buzzerNumber}</div>
              </div>
              <p className="buzzer-instruction">Please collect your Buzzer from the counter</p>
            </div>

            <div className="summary-card">
              <span className="summary-label">ORDER SUMMARY</span>
              <div className="summary-details">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>Rs.{subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Taxes & Fees</span>
                  <span>Rs.{tax.toFixed(2)}</span>
                </div>
                <div className="summary-row total-row">
                  <span>Total Amount</span>
                  <span className="total-amount">Rs.{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 'tracking' && (
        <div className="checkout-content tracking-content">
          <h2 className="tracking-title">Order Placed Successfully</h2>
          <p className="tracking-subtitle">Please verify your table and contact details before confirming.</p>

          <div className="tracking-cards">
            <div className="buzzer-card-small">
              <span className="buzzer-label-small">YOUR BUZZER</span>
              <div className="buzzer-display-small">
                <div className="buzzer-icon-small">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <circle cx="20" cy="20" r="8" stroke="#DB5106" strokeWidth="2"/>
                    <circle cx="20" cy="20" r="5" fill="#DB5106"/>
                    <path d="M20 5v3M20 32v3M8 12l2 2M30 10l-2 2M5 20h3M32 20h3M8 28l2-2M30 30l-2-2" stroke="#666" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="buzzer-number-small">{buzzerNumber}</div>
              </div>
              <p className="buzzer-text-small">Please collect your Buzzer from the counter</p>
            </div>

            <div className="summary-card-small">
              <span className="summary-label-small">ORDER SUMMARY</span>
              <div className="summary-details-small">
                <div className="summary-row-small">
                  <span>Subtotal</span>
                  <span>Rs.{subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row-small">
                  <span>Taxes & Fees</span>
                  <span>Rs.{tax.toFixed(2)}</span>
                </div>
                <div className="summary-row-small total-row-small">
                  <span>Total Amount</span>
                  <span className="total-amount-small">Rs.{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="tracking-section">
            <div className="tracking-header">
              <h3>Track Your Order</h3>
              <div className="order-id-badge">
                <span>Order ID: {orderId}</span>
              </div>
            </div>

            <div className="tracking-time-badge">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 4v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span>ESTIMATED TIME</span>
              <span className="time-value">12-15 Mins</span>
            </div>

            <div className="progress-tracker">
              <div className={`progress-step ${orderStatus === 'placed' || orderStatus === 'preparing' || orderStatus === 'ready' || orderStatus === 'served' ? 'active' : ''}`}>
                <div className="progress-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="progress-label">Order Placed</span>
              </div>

              <div className={`progress-line ${orderStatus === 'preparing' || orderStatus === 'ready' || orderStatus === 'served' ? 'active' : ''}`}></div>

              <div className={`progress-step ${orderStatus === 'preparing' || orderStatus === 'ready' || orderStatus === 'served' ? 'active' : ''}`}>
                <div className="progress-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <span className="progress-label">Preparing</span>
              </div>

              <div className={`progress-line ${orderStatus === 'ready' || orderStatus === 'served' ? 'active' : ''}`}></div>

              <div className={`progress-step ${orderStatus === 'ready' || orderStatus === 'served' ? 'active' : ''}`}>
                <div className="progress-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M9 11l3 3L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="progress-label">Ready</span>
              </div>

              {orderType === 'dine-in' && (
                <>
                  <div className={`progress-line ${orderStatus === 'served' ? 'active' : ''}`}></div>
                  <div className={`progress-step ${orderStatus === 'served' ? 'active' : ''}`}>
                    <div className="progress-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                        <path d="M9 9h6M9 15h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <span className="progress-label">Served</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {step === 'complete' && (
        <div className="checkout-content complete-content">
          <div className="complete-icon">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="58" stroke="#DB5106" strokeWidth="4"/>
              <path d="M35 60l20 20 30-40" stroke="#DB5106" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <h2 className="complete-title">
            {orderType === 'dine-in' ? 'Order Served Successfully!' : 'Order Ready for Pickup!'}
          </h2>
          <p className="complete-subtitle">
            {orderType === 'dine-in' 
              ? 'Your delicious meal has been served. Enjoy your food! 🍽️'
              : 'Your order is ready! Please collect it from the counter. 🎉'}
          </p>

          <div className="complete-details">
            <div className="complete-info-card">
              <div className="complete-info-row">
                <span className="complete-info-label">Order ID</span>
                <span className="complete-info-value">{orderId}</span>
              </div>
              <div className="complete-info-row">
                <span className="complete-info-label">Buzzer Number</span>
                <span className="complete-info-value buzzer-highlight">{buzzerNumber}</span>
              </div>
              <div className="complete-info-row">
                <span className="complete-info-label">Customer Name</span>
                <span className="complete-info-value">{name}</span>
              </div>
              {orderType === 'dine-in' && tableNumber && (
                <div className="complete-info-row">
                  <span className="complete-info-label">Table Number</span>
                  <span className="complete-info-value">Table {tableNumber}</span>
                </div>
              )}
            </div>

            <div className="complete-summary-card">
              <h4 className="complete-summary-title">Order Summary</h4>
              <div className="complete-summary-row">
                <span>Subtotal</span>
                <span>Rs.{subtotal.toFixed(2)}</span>
              </div>
              <div className="complete-summary-row">
                <span>Tax (5%)</span>
                <span>Rs.{tax.toFixed(2)}</span>
              </div>
              <div className="complete-summary-row complete-total">
                <span>Total Amount</span>
                <span className="complete-total-amount">Rs.{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="complete-message">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="#DB5106"/>
              <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <p>Thank you for dining with us! We hope you enjoyed your meal.</p>
          </div>

          <button className="ok-btn" onClick={handleFinishOrder}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16z" stroke="currentColor" strokeWidth="2"/>
              <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            OK - BACK TO MENU
          </button>
        </div>
      )}
    </div>
  )
}

export default Checkout
