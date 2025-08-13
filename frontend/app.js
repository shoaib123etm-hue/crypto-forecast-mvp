// Backend API ka URL (Railway deploy hone ke baad update karo)
const API_URL = "https://your-backend-name.up.railway.app/api/predict";

async function fetchPrediction() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        document.getElementById("crypto-data").innerHTML = `
            <p>Symbol: <strong>${data.symbol}</strong></p>
            <p>Current Price: $${data.current_price}</p>
            <p>Predicted Price: $${data.predicted_price}</p>
            <p>Timestamp: ${data.timestamp}</p>
        `;
    } catch (err) {
        document.getElementById("crypto-data").innerHTML = `<p style="color:red;">Error loading data.</p>`;
    }
}

fetchPrediction();
