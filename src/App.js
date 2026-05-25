import React, { Component } from 'react';
import './App.css';
import profileImg from './profile.jpg'; // Keeps your local image import smoothly

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      // 1. Updated state object with Cristiano Ronaldo's data
      person: {
        fullName: "Cristiano Ronaldo",
        bio: "Widely regarded as one of the greatest football players of all time. A five-time Ballon d'Or winner, historic top goalscorer for club and country, and global icon known for his elite elite work ethic, athleticism, and championship legacy.",
        imgSrc: profileImg, 
        profession: "Professional Footballer / Athlete"
      },
      shows: false,
      timeInterval: 0
    };
    this.timerId = null;
  }

  // 2. Starts the live count as soon as the DOM finishes mounting
  componentDidMount() {
    this.timerId = setInterval(() => {
      this.setState(prevState => ({
        timeInterval: prevState.timeInterval + 1
      }));
    }, 1000);
  }

  // 3. Destroys the interval task clean when leaving the component
  componentWillUnmount() {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  // 4. Modifies the visibility flag state
  toggleShowProfile = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  render() {
    const { person, shows, timeInterval } = this.state;

    return (
      <div className="app-container">
        {/* Live Mounted Timer Badge */}
        <div className="timer-badge">
          Component mounted <span>{timeInterval}s</span> ago
        </div>

        {/* Toggle Button */}
        <div className="controls">
          <button className="btn-toggle" onClick={this.toggleShowProfile}>
            {shows ? "Hide CR7 Profile" : "Show CR7 Profile"}
          </button>
        </div>

        {/* Conditional profile view based on boolean state */}
        {shows && (
          <div className="profile-card animate-fade-in">
            <div className="image-frame">
              <img src={person.imgSrc} alt={person.fullName} className="profile-img" />
            </div>
            <div className="profile-details">
              <h1 className="profile-name">{person.fullName}</h1>
              <h3 className="profile-profession">{person.profession}</h3>
              <p className="profile-bio">{person.bio}</p>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default App;