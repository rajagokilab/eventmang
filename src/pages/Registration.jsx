// src/pages/Registration.jsx
import React, { Component } from 'react';

export default class Registration extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      contact: '',
      preferences: '',
      message: ''
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.setState({ message: 'Registration successful!' });
  };

  render() {
    const { name, contact, preferences, message } = this.state;

    return (
      <section>
        <h2>Event Registration</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Name</label>
            <input
              name="name"
              value={name}
              onChange={this.handleChange}
              required
            />
          </div>

          <div>
            <label>Contact</label>
            <input
              name="contact"
              value={contact}
              onChange={this.handleChange}
              required
            />
          </div>

          <div>
            <label>Preferences</label>
            <textarea
              name="preferences"
              value={preferences}
              onChange={this.handleChange}
            />
          </div>

          <button type="submit">Register</button>
        </form>

        {message && <p>{message}</p>}
      </section>
    );
  }
}
