const NutBamMayTinh = (props) => {
  return (
    <div>
      {props.danhSachNut.map((item) => (
        <button
          onClick={() => {
            if (item === "Clear") {
              props.setTextManHinh("");
              return;
            }
            if (item === "=") {
              props.setTextManHinh(eval(props.textManHinh));
              return;
            }
            props.setTextManHinh(props.textManHinh + item);
          }}
          style={{
            width: 50,
            height: 20,
            backgroundColor: "green",
            border: "1px solid white",
          }}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default NutBamMayTinh;
