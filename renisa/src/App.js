import React, { Component } from "react";
import axios from "axios";

class App extends Component {
  state = {
    value1: "",
    value2: "",
    value3: "",
    value4: "",
    value5: "",
    value6: "",
    value7: "",
    prediction: null,
    error: null,
  };

  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value,
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { value1, value2, value3, value4, value5, value6, value7 } = this.state;
    
    axios.post("http://127.0.0.1:5000/api/predict/", {
      v1: value1,
      v2: value2,
      v3: value3,
      v4: value4,
      v5: value5,
      v6: value6,
      v7: value7
    })
    .then((response) => {
      this.setState({ prediction: response.data.prediction, error: null });
    })
    .catch((error) => {
      this.setState({ error: "An error occurred. Please try again later." });
    });
  };

  render() {
    const { value1, value2, value3, value4, value5, value6, value7, prediction, error } = this.state;
    return (
      <div>
        <h1 style={{ paddingLeft: '10px', color: 'black' }}><center>Tax Prediction</center></h1>

        <form onSubmit={this.handleSubmit}>
          <center>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ marginRight: '10px', marginLeft: '20px', color: 'black' }}>Country:</label>
              <input type="text" name="value1" value={value1} onChange={this.handleChange} />
            </div>
          </center>
          <center>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ marginRight: '10px', marginLeft: '20px', color: 'black' }}>Region:</label>
              <input type="text" name="value2" value={value2} onChange={this.handleChange} />
            </div>
          </center>
          <center>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ marginRight: '10px', marginLeft: '20px', color: 'black' }}>Year:</label>
              <input type="text" name="value3" value={value3} onChange={this.handleChange} />
            </div>
          </center>
          <center>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ marginRight: '10px', marginLeft: '20px', color: 'black' }}>Property Rights:</label>
              <input type="text" name="value4" value={value4} onChange={this.handleChange} />
            </div>
          </center>
          <center>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ marginRight: '10px', marginLeft: '20px', color: 'black' }}>Government Integrity:</label>
              <input type="text" name="value5" value={value5} onChange={this.handleChange} />
            </div>
          </center>
          <center>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ marginRight: '10px', marginLeft: '20px', color: 'black' }}>Tax Burden:</label>
              <input type="text" name="value6" value={value6} onChange={this.handleChange} />
            </div>
          </center>
          <center>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ marginRight: '10px', marginLeft: '20px', color: 'black' }}>Government Spending:</label>
              <input type="text" name="value7" value={value7} onChange={this.handleChange} />
            </div>
          </center>
          <center>
            <div style={{ marginRight: '10px', marginLeft: '20px', color: 'black' }}>
              <button type="submit">Submit</button>
            </div>
          </center>
        </form>

        {prediction !== null && (
          <div>
            <h2 style={{ marginRight: '10px', marginLeft: '20px', color: 'wheat' }}>Prediction:</h2>
            <p style={{ marginRight: '10px', marginLeft: '20px', color: 'wheat' }}>{prediction}</p>
          </div>
        )}

        {error && <div>Error: {error}</div>}
      </div>
    );
  }
}

export default App;
