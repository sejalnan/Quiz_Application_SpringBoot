import styles from "../CSS/Button.module.css";

function Button({ children, onClick, disabled }) {
  return (
    <button
      className={`btn btn-success w-100 mt-3 ${styles.btn}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
