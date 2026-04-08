

import { Card } from "react-bootstrap";

const Player = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image
}) => {
  return (
    <Card
      style={{
        width: "18rem",
        margin: "15px",
        borderRadius: "10px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        transition: "0.3s"
      }}
      className="text-center"
    >
      <Card.Img
        variant="top"
        src={image}
        style={{ height: "200px", objectFit: "cover", width: "18rem"}}
        className="rounded-2"
      />

      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey:</strong> #{jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

/* ✅ Default Props */
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: "N/A",
  image: "https://via.placeholder.com/300"
};

export default Player;