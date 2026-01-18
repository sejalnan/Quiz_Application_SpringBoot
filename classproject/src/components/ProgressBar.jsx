import styles from "../CSS/ProgressBar.module.css";

function ProgressBar({ current, total }) {
  const percentage = (current / total) * 100;

  return (
    <div className={`progress mb-3 ${styles.progress}`}>
      <div
        className="progress-bar"
        role="progressbar"
        style={{ width: `${percentage}%` }}
      >
        {current}/{total}
      </div>
    </div>
  );
}

export default ProgressBar;
