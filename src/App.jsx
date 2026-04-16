import React from "react";
import Card from "./Components/Card";

function App() {
  return (
    <div className="cards_container">
      <Card
        img="https://i.pinimg.com/1200x/03/54/a3/0354a313ded0f00c9a621aee6ca87951.jpg"
        name="Aarav Mehta"
        role="UI/UX Designer"
        tag1="Figma"
        tag2="Wireframing"
        rating={4.7}
        earned="$14K+"
        rate="$55/hr"
      />

      <Card
        img="https://i.pinimg.com/736x/23/57/24/235724d60503e6429c4a621f35a42fbe.jpg"
        name="Sophia Chan"
        role="Product Designer"
        tag1="UX Strategy"
        tag2="Prototyping"
        rating={4.8}
        earned="$22K+"
        rate="$95/hr"
      />

      <Card
        img="https://i.pinimg.com/736x/b4/22/27/b42227b55bae72b1d3894db148b44c55.jpg"
        name="Riya Sharma"
        role="Frontend Developer"
        tag1="React"
        tag2="Tailwind"
        rating={4.6}
        earned="$10K+"
        rate="$45/hr"
      />

      <Card
        img="https://i.pinimg.com/736x/70/98/91/709891f06ecfe7260fbcc88787cf59ce.jpg"
        name="Liam Carter"
        role="Full Stack Developer"
        tag1="Node.js"
        tag2="MongoDB"
        rating={4.5}
        earned="$19K+"
        rate="$80/hr"
      />

      <Card
        img="https://i.pinimg.com/1200x/1b/37/6e/1b376efd334574683266abf4b8951234.jpg"
        name="Karan Patel"
        role="Mobile App Developer"
        tag1="Flutter"
        tag2="Android"
        rating={4.7}
        earned="$17K+"
        rate="$60/hr"
      />

      <Card
        img="https://i.pinimg.com/736x/91/86/30/91863005f5709eb393745fe9f6901168.jpg"
        name="Aisha Khan"
        role="UX Researcher"
        tag1="User Testing"
        tag2="Analytics"
        rating={4.9}
        earned="$25K+"
        rate="$90/hr"
      />
    </div>
  );
}
export default App;
