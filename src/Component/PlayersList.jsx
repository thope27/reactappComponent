

import Players from "../Players";
import Player from "./Player";
import { Container } from "react-bootstrap";

const playersList = () => {
  return (
    <Container
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: "30px",
      }}
    >
      {Players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </Container>
  );
};

export default playersList;