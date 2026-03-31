import { useState } from "react";

// ─── SVG helpers ──────────────────────────────────────────────────────────────
const ChipSVG = () => (
  <svg width="38" height="28" viewBox="0 0 38 28" fill="none">
    <rect width="38" height="28" rx="5" fill="#D4A843" />
    <rect x="1" y="1" width="36" height="26" rx="4" stroke="#B8922F" strokeWidth="0.5" fill="none" />
    <line x1="13" y1="1" x2="13" y2="27" stroke="#B8922F" strokeWidth="0.8" />
    <line x1="25" y1="1" x2="25" y2="27" stroke="#B8922F" strokeWidth="0.8" />
    <line x1="1" y1="9" x2="37" y2="9" stroke="#B8922F" strokeWidth="0.8" />
    <line x1="1" y1="19" x2="37" y2="19" stroke="#B8922F" strokeWidth="0.8" />
    <rect x="13" y="9" width="12" height="10" rx="1" fill="#C49A30" stroke="#B8922F" strokeWidth="0.5" />
  </svg>
);

const VisaLogo = () => (
  <svg width="52" height="18" viewBox="0 0 52 18" fill="none">
    <text x="0" y="15" fontFamily="serif" fontWeight="700" fontSize="18" fill="white" letterSpacing="-0.5">VISA</text>
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="7" fill="rgba(255,255,255,0.15)" />
    <polyline points="4,7 6,9 10,5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const LockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="7" width="10" height="8" rx="1.5" />
    <path d="M5 7V5a3 3 0 016 0v2" />
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────
const PLANS = [
  {
    id: "starter",
    name: "Starter",
    monthly: 9,
    annual: 86,
    desc: "For solo builders",
    color: "#7C6AF7",
    features: ["3 projects", "5 GB storage", "Email support", "API access", "Basic analytics"],
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 29,
    annual: 278,
    desc: "For growing teams",
    color: "#E8435A",
    popular: true,
    features: ["Unlimited projects", "50 GB storage", "Priority support", "Advanced analytics", "Team collaboration", "Custom domains"],
  },
  {
    id: "business",
    name: "Business",
    monthly: 50,
    annual: 480,
    desc: "For organisations",
    color: "#F59E0B",
    features: ["Everything in Pro", "500 GB storage", "Dedicated manager", "SSO & audit logs", "SLA guarantee", "White-label"],
  },
];

// ─── Animated card preview ────────────────────────────────────────────────────
function CardPreview({ number, name, expiry, flipped }) {
  const display = number.replace(/\s/g, "").padEnd(16, "•").replace(/(.{4})/g, "$1 ").trim();
  return (
    <div className="card-preview-container">
      <div className="card-preview-inner" style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}>
        {/* Front */}
        <div className="card-front">
          <div className="card-header">
            <div className="card-logo-circle">
              <div className="card-logo-dot"></div>
            </div>
            <ChipSVG />
          </div>
          <div>
            <div className="card-number">{display}</div>
            <div className="card-footer">
              <div className="card-field">
                <div className="card-field-label">Card holder</div>
                <div className="card-field-value">{name || "YOUR NAME"}</div>
              </div>
              <div className="card-field">
                <div className="card-field-label">Expires</div>
                <div className="card-field-value">{expiry || "MM / YY"}</div>
              </div>
              <VisaLogo />
            </div>
          </div>
        </div>
        {/* Back */}
        <div className="card-back">
          <div className="card-back-mag"></div>
          <div className="card-back-content">
            <div className="card-back-stripe" />
            <div className="card-back-cvc">•••</div>
          </div>
          <div className="card-back-visa">
            <VisaLogo />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Plan card ────────────────────────────────────────────────────────────────
function PlanCard({ plan, selected, annual, onSelect }) {
  const price = annual ? plan.annual : plan.monthly;
  const oldPrice = annual ? plan.monthly * 12 : null;

  return (
    <div
      onClick={() => onSelect(plan.id)}
      className={`plan-card ${selected ? "selected" : ""}`}
      style={{
        background: selected ? plan.color : "rgba(255,255,255,0.04)",
        border: selected ? `2px solid ${plan.color}` : "2px solid rgba(255,255,255,0.08)",
        boxShadow: selected ? `0 20px 60px ${plan.color}40` : "none",
      }}
    >
      {plan.popular && <div className="plan-popup">Most popular</div>}
      
      <div style={{ marginBottom: "16px" }}>
        <div className="plan-desc">{plan.desc}</div>
        <div className="plan-name">{plan.name}</div>
      </div>

      <div className="plan-price">
        <span className="plan-price-amount">${price}</span>
        <span className="plan-price-period">/{annual ? "yr" : "mo"}</span>
      </div>

      {oldPrice ? (
        <div className="plan-old-price">Was ${oldPrice}/yr</div>
      ) : <div style={{ marginBottom: "16px", height: "16px" }} />}

      <div className="plan-features">
        {plan.features.map((f) => (
          <div key={f} className="plan-feature">
            <CheckIcon />
            {f}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function SubscriptionApp() {
  const [step, setStep] = useState("plans"); // "plans" | "checkout" | "success"
  const [annual, setAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [email, setEmail] = useState("");
  const [flipped, setFlipped] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors] = useState({});

  const plan = PLANS.find((p) => p.id === selectedPlan);
  const price = annual ? plan.annual : plan.monthly;

  const formatCard = (val) =>
    val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (val) => {
    const d = val.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? d.slice(0, 2) + " / " + d.slice(2) : d;
  };

  const validate = () => {
    const e = {};
    if (!email.includes("@")) e.email = "Valid email required";
    if (cardNumber.replace(/\s/g, "").length < 16) e.cardNumber = "Enter full 16-digit card number";
    if (!cardName.trim()) e.cardName = "Cardholder name required";
    if (expiry.replace(/[\s/]/g, "").length < 4) e.expiry = "Enter valid expiry";
    if (cvc.length < 3) e.cvc = "Enter 3-digit CVC";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setStep("success"); }, 2200);
  };

  return (
    <div className="app-container">
      {/* Background glow orbs */}
      <div className="bg-glow-container">
        <div className="glow-orb glow-orb-1" />
        <div className="glow-orb glow-orb-2" />
        <div className="glow-orb glow-orb-3" />
      </div>

      <div className="app-content">
        {/* Logo */}
        <div className="logo fade-up">
          <div className="logo-box">
            <div className="logo-inner" />
          </div>
          <span className="logo-text">KNIGHTS</span>
        </div>

          {/* ─── PLANS ─── */}
          {step === "plans" && (
            <>
              <div className="plans-header fade-up">
                <div className="plans-badge">
                  Simple pricing · No surprises
                </div>
                <h1 className="plans-title">
                  Choose your<br />
                  <span className="plans-title-gradient">perfect plan</span>
                </h1>
                <p className="plans-subtitle">
                  Start free. Scale as you grow. Cancel anytime.
                </p>
              </div>

              {/* Billing toggle */}
              <div className="billing-toggle-container fade-up fade-up-1">
                <span className={`billing-toggle-label ${annual ? "inactive" : "active"}`}>Monthly</span>
                <div onClick={() => setAnnual(!annual)} className={`billing-switch ${annual ? "on" : "off"}`}>
                  <div className={`billing-switch-thumb ${annual ? "on" : "off"}`} />
                </div>
                <span className={`billing-toggle-label ${annual ? "active" : "inactive"}`}>
                  Annual
                  <span className="billing-badge">−20%</span>
                </span>
              </div>

              {/* Plans grid */}
              <div className="plans-grid fade-up fade-up-2">
                {PLANS.map((p) => (
                  <PlanCard key={p.id} plan={p} selected={selectedPlan === p.id} annual={annual} onSelect={setSelectedPlan} />
                ))}
              </div>

              {/* CTA */}
              <div className="cta-section fade-up fade-up-3">
                <button
                  onClick={() => setStep("checkout")}
                  className="cta-button"
                  style={{ background: `linear-gradient(135deg, ${plan.color}, ${plan.color}cc)`, boxShadow: `0 12px 40px ${plan.color}50` }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                >
                  Continue with {plan.name} — ${price}/{annual ? "yr" : "mo"}
                </button>
                <div className="cta-footer">
                  {["14-day free trial", "Cancel anytime", "SSL secured"].map((t) => (
                    <span key={t} className="cta-footer-item">
                      <LockIcon /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ─── CHECKOUT ─── */}
          {step === "checkout" && (
            <div className="checkout-container">
              <button onClick={() => setStep("plans")} className="back-button">
                ← Back to plans
              </button>

              <div className="checkout-header fade-up">
                <h2>Secure checkout</h2>
                <p>{plan.name} plan · ${price}/{annual ? "yr" : "mo"}</p>
              </div>

              <div className="card-preview-wrapper fade-up fade-up-1">
                <CardPreview number={cardNumber} name={cardName} expiry={expiry} flipped={flipped} />
              </div>

              <div className="form-section fade-up fade-up-2">
                <div className="form-group">
                  <label className="form-label">Email address</label>
                  <input 
                    type="email" 
                    placeholder="" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    className={`form-input ${errors.email ? "error" : ""}`}
                  />
                  {errors.email && <div className="form-error">{errors.email}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Card number</label>
                  <div className="form-input-wrapper">
                    <input 
                      type="text" 
                      placeholder="" 
                      value={cardNumber} 
                      onChange={(e) => setCardNumber(formatCard(e.target.value))} 
                      className={`form-input ${errors.cardNumber ? "error" : ""}`}
                      style={{ paddingRight: "80px" }}
                    />
                    <div className="visa-badge">
                      <VisaLogo />
                    </div>
                  </div>
                  {errors.cardNumber && <div className="form-error">{errors.cardNumber}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Cardholder name</label>
                  <input 
                    type="text" 
                    placeholder="" 
                    value={cardName} 
                    onChange={(e) => setCardName(e.target.value)} 
                    className={`form-input ${errors.cardName ? "error" : ""}`}
                  />
                  {errors.cardName && <div className="form-error">{errors.cardName}</div>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Expiry</label>
                    <input 
                      type="text" 
                      placeholder="MM / YY" 
                      value={expiry} 
                      onFocus={() => setFlipped(false)} 
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))} 
                      className={`form-input ${errors.expiry ? "error" : ""}`}
                    />
                    {errors.expiry && <div className="form-error">{errors.expiry}</div>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">CVC</label>
                    <input 
                      type="text" 
                      placeholder="•••" 
                      maxLength={4} 
                      value={cvc} 
                      onFocus={() => setFlipped(true)} 
                      onBlur={() => setFlipped(false)} 
                      onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))} 
                      className={`form-input ${errors.cvc ? "error" : ""}`}
                    />
                    {errors.cvc && <div className="form-error">{errors.cvc}</div>}
                  </div>
                </div>

                {/* Order summary */}
                <div className="order-summary">
                  <div className="order-line">
                    <span>{plan.name} plan</span><span>${price}/{annual ? "yr" : "mo"}</span>
                  </div>
                  <div className="order-line">
                    <span>Billing</span><span>{annual ? "Annual" : "Monthly"}</span>
                  </div>
                  <div className="order-total">
                    <span>Total today</span>
                    <span style={{ color: plan.color }}>${price}.00</span>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={processing}
                  className="pay-button"
                  style={{
                    background: processing ? "rgba(255,255,255,0.08)" : `linear-gradient(135deg, ${plan.color}, ${plan.color}bb)`,
                    boxShadow: processing ? "none" : `0 12px 40px ${plan.color}40`
                  }}
                >
                  {processing ? (
                    <>
                      <div className="spinner" />
                      Processing…
                    </>
                  ) : (
                    <><LockIcon /> Pay ${price}.00 securely</>
                  )}
                </button>

                <div className="checkout-footer">
                  {["Visa accepted", "SSL secured", "Cancel anytime"].map((t) => (
                    <span key={t} className="checkout-footer-item">
                      <LockIcon /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ─── SUCCESS ─── */}
          {step === "success" && (
            <div className="success-container fade-up">
              <div className="success-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <polyline points="6,16 13,23 26,10" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>
              <h2 className="success-title">You're in! 🎉</h2>
              <p className="success-message">
                Welcome to the {plan.name} plan. Receipt and login details have been sent to your inbox.
              </p>
              <div className="success-details">
                {[["Plan", plan.name], ["Amount paid", `$${price}.00`], ["Next billing", annual ? "In 12 months" : "In 30 days"]].map(([k, v], i) => (
                  <div key={k} className={`success-detail-row ${i === 2 ? "last" : ""}`}>
                    <span className="success-detail-label">{k}</span>
                    <span className={`success-detail-value ${i === 1 ? "amount" : ""}`}>{v}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => { setStep("plans"); setCardNumber(""); setCardName(""); setExpiry(""); setCvc(""); setEmail(""); setErrors({}); }}
                className="success-button"
              >
                ← Back to plans
              </button>
            </div>
          )}

        </div>
      </div>
    
  );
}