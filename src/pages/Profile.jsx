// src/pages/Profile.jsx
import React, { Component } from 'react';
import { UserContext } from '../context/UserContext';

export default class Profile extends Component {
  static contextType = UserContext;

  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      bio: '',
      message: ''
    };
  }

  componentDidMount() {
    const { user } = this.context;
    if (user) {
      this.setState({ name: user.name, email: user.email });
    }
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.setState({ message: 'Profile saved (mock)' });
  };

  render() {
    const { name, email, bio, message } = this.state;
    return (
      <section>
        <h2>Profile</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Name</label>
            <input name="name" value={name} onChange={this.handleChange} />
          </div>
          <div>
            <label>Email</label>
            <input name="email" value={email} onChange={this.handleChange} />
          </div>
          <div>
            <label>Bio</label>
            <textarea name="bio" value={bio} onChange={this.handleChange} />
          </div>
          <button type="submit">Save Profile</button>
        </form>
        {message && <p>{message}</p>}
      </section>
    );
  }
}
