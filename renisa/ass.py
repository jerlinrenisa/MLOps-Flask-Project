import numpy as np
from flask import Flask, request, jsonify, render_template
import pickle
import pandas as pd

# Create Flask app
flask_app = Flask(__name__)
model = pickle.load("cd C:\Users\jerlinrenisa\OneDrive\Documents\MLOps");
open("model.pkl", "rb")

# Load CSV data
data = pd.read_csv("/content/freedom_index.csv")

@flask_app.route("/")
def Home():
    return render_template("index.html")

@flask_app.route("/predict", methods=["POST"])
def predict():
    # Read features from form input
    float_features = [float(x) for x in request.form.values()]
    features = [np.array(float_features)]

    # Make prediction
    prediction = model.predict(features)

    # Return prediction result
    return render_template("index.html", prediction_text="The flower species is {}".format(prediction))

if __name__ == "__main__":
    flask_app.run(debug=True)

