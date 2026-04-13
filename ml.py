import streamlit as st
import pandas as pd
import numpy as np
from sklearn.linear_model import LogisticRegression
import pickle

# Load the trained model
loaded_model = pickle.load(open("C:\\users\\jerlinrenisa\\Downloads\\trained_model.sav", 'rb'))

# Streamlit app title and description
st.title("Tax Prediction App")

# Center-align input fields
st.markdown("<h2 style='text-align: center;'>Enter Tax Attributes</h2>", unsafe_allow_html=True)

# Input fields for user input
property_rights = st.slider("Property Rights", min_value=0, max_value=100, step=1, value=50)
government_integrity = st.slider("Government Integrity", min_value=0, max_value=100, step=1, value=50)
judicial_effectiveness = st.slider("Judicial Effectiveness", min_value=0, max_value=100, step=1, value=50)
tax_burden = st.slider("Tax Burden", min_value=0, max_value=100, step=1, value=50)
government_spending = st.slider("Government Spending", min_value=0, max_value=100, step=1, value=50)
fiscal_health = st.slider("Fiscal Health", min_value=0, max_value=100, step=1, value=50)
business_freedom = st.slider("Business Freedom", min_value=0, max_value=100, step=1, value=50)
labor_freedom = st.slider("Labor Freedom", min_value=0, max_value=100, step=1, value=50)
monetary_freedom = st.slider("Monetary Freedom", min_value=0, max_value=100, step=1, value=50)
trade_freedom = st.slider("Trade Freedom", min_value=0, max_value=100, step=1, value=50)
investment_freedom = st.slider("Investment Freedom", min_value=0, max_value=100, step=1, value=50)
financial_freedom = st.slider("Financial Freedom", min_value=0, max_value=100, step=1, value=50)

# Predict button
if st.button("Predict"):
    # Convert user input into array for prediction
    input_data = np.array([[property_rights, government_integrity, judicial_effectiveness, tax_burden, government_spending, fiscal_health, business_freedom, labor_freedom, monetary_freedom, trade_freedom, investment_freedom, financial_freedom]])

    # Make prediction
    prediction = loaded_model.predict(input_data)

    # Print the tax recommendation based on the prediction
    if prediction[0] == 0:
        st.write('They need to pay tax')
    else:
        st.write('No tax needed')