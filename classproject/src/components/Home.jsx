import styles from "../CSS/Home.module.css";

function Home({ quizData, startQuiz, scores }) {
  return (
    <div className={styles.home}>
      <h2 className="text-center mb-4">Quiz Application</h2>

      {Object.keys(quizData).map((topic) => (
        <div key={topic} className={`card p-3 mb-3 ${styles.card}`}>
          <h4>{topic}</h4>
          <p>Total Questions: {quizData[topic].length}</p>

          {scores[topic] !== undefined && (
            <p className="text-success">
              Last Score: {scores[topic]} / {quizData[topic].length}
            </p>
          )}

          <button className="btn btn-primary" onClick={() => startQuiz(topic)}>
            Start {topic} Quiz
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
