import React from  "react";
import Players from "./Players";
import Player from "./Player";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const PlayerList = () => {
    return (
        <Container>
            <Row>
                {Players.map((player, index) => (
                    <Col key={index} md={3}>
                        <Player {...player} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default PlayerList;

