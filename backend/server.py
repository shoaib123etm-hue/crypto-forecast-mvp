from flask import Flask, jsonify
import random
import datetime
import os

app = Flask(__name__)

@app.route("/api/predict")
def predict_price():
    prediction = {
        "symbol": "BTC",
        "current_price": round(random.uniform(28000, 31000), 2),
        "predicted_price": round(random.uniform(28500, 31500), 2),
        "timestamp": datetime.datetime.utcnow().isoformat() + "Z"
    }
    return jsonify(prediction)

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
