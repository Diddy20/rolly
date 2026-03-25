export default function Billing() {
  return (
    <div>

      <h1 style={{ marginBottom: 20 }}>Billing</h1>

      <div style={{ display: "flex", gap: 20 }}>

        <div style={card}>
          <h3>GCash</h3>
          <p>Pay via mobile wallet</p>
          <button style={btn}>Pay</button>
        </div>

        <div style={card}>
          <h3>PayPal</h3>
          <p>International payments</p>
          <button style={btn}>Pay</button>
        </div>

        <div style={card}>
          <h3>Credit Card</h3>
          <p>Visa / Mastercard</p>
          <button style={btn}>Pay</button>
        </div>

      </div>

    </div>
  );
}

const card = {
  background: "white",
  padding: 20,
  borderRadius: 10,
  flex: 1,
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

const btn = {
  marginTop: 10,
  padding: "10px 15px",
  background: "#2563EB",
  color: "white",
  border: "none",
  borderRadius: 5
};