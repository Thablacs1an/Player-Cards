      import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


const Player = ({name, nationality, team, jerseyNumber, age, image}) => {
    return (
       


    <Card className="bg-dark shadow-sm text-light" style={{ width: '18rem', margin: '10px', padding: '10px'}}>
      <Card.Img variant="top" src={image} alt={name}/>
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
         <span className='text-primary'> </span> Team: {team} <br />
          <span className='text-success'> </span> Nationality: {nationality} <br />
          <span className='text-danger'> </span> Jersey Number: {jerseyNumber} <br />
          <span className='text-warning'></span> Age: {age} <br />
        </Card.Text>
        <Button className=" bg-dark text-light">Checkout Bio</Button>
      </Card.Body>
    </Card>
  );
};

Player.defaultProps = {
    name: "Unknonwn",
    nationality: "Unknown",
    team: "Unknown",
    jerseyNumber: "Unknown",
    age: "Unknown",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0p6PnzYpZdiqS7qD97Xba_9kGDesEJ1KrGA"
}

export default Player;