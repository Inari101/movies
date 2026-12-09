import React from "react";
import { Button, Card } from "react-bootstrap";
import ReactStarsImport from "react-stars";

const ReactStars = ReactStarsImport.default;

const MovieCard = ({ movie }) => {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        style={{ height: "22rem", objectFit: "cover" }}
        variant="top"
        src={movie.posterUrl}
      />
      <Card.Body>
        <Card.Title>{movie.title}</Card.Title>
        <Card.Text
          className="border p-2 rounded"
          style={{ overflow: "scroll", height: "100px" }}
        >
          {movie.description}
        </Card.Text>
        <Card.Text>Rate: {movie.rate}</Card.Text>
        <ReactStars count={5} size={28} color2={"#ffd700"} value={movie.rate} edit={false} half={false} />
        <div className="d-flex justify-content-between">
          <Button variant="dark">Description</Button>
          <Button variant="outline-dark">Trailer</Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
