import styles from "../CSS/Options.module.css";

function Options({ options, selected, setSelected }) {
  return (
    <>
      {options.map((option, index) => (
        <div className="form-check my-2" key={index}>
          <input
            className="form-check-input"
            type="radio"
            name="option"
            checked={selected === index}
            onChange={() => setSelected(index)}
          />
          <label
            className={`form-check-label ${
              selected === index ? styles.selected : ""
            }`}
          >
            {option}
          </label>
        </div>
      ))}
    </>
  );
}

export default Options;
