import Options from "./Options";
import Button from "./Button";
import styles from "../CSS/Question.module.css";

function Question({
  data,
  currentQ,
  total,
  selected,
  setSelected,
  handleNext,
  isLast,
}) {
  return (
    <>
      <h6 className="text-muted">
        Question {currentQ + 1} of {total}
      </h6>

      <h4 className={`my-3 ${styles.question}`}>{data.question}</h4>

      <Options
        options={data.options}
        selected={selected}
        setSelected={setSelected}
      />

      <Button disabled={selected === null} onClick={handleNext}>
        {isLast ? "Finish" : "Next"}
      </Button>
    </>
  );
}

export default Question;
