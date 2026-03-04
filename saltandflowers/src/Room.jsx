const Room = (props) => {
  return (
    <>
      <h3>
      My Room: {props.name} (inside {props.houseName})
      </h3>
    </>

  );
};

export default Room;