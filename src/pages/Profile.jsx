// src/pages/Profile.jsx
import React from 'react';
import { UserContext } from '../context/UserContext';

export default class Profile extends React.Component {
  static contextType = UserContext; // access context in class component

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
    // simulate fetching profile from context or API
    const { user } = this.context;
    if (user) {
      this.setState({ name: user.name, email: user.email });
    }

    // example of adding an event listener
    window.addEventListener('beforeunload', this.handleBeforeUnload);
  }

  componentWillUnmount() {
    // cleanup listener
    window.removeEventListener('beforeunload', this.handleBeforeUnload);
  }

  handleBeforeUnload = (e) => {
    // custom cleanup logic if needed
    // e.returnValue = ''; // uncomment if you want a browser confirm dialog
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    // perform validation here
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
