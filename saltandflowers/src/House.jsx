import './App.css'
import Room from './Room'

const House = ( props ) => {
  return(
    <>
    <h2>My House: {props.name}</h2>

    <Room name="bedroom" houseName={props.name} />
    <Room name="kithcen" houseName={props.name} />
    </>
  );
};

export default House;