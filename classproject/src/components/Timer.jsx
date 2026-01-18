import styles from "../CSS/Timer.module.css";

function Timer({ timeLeft }) {
  return (
    <div className={`text-end mb-2 ${styles.timer}`}>
      ⏱ Time Left: <span>{timeLeft}s</span>
    </div>
  );
}

export default Timer;
