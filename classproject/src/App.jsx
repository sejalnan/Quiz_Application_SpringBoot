import { useState, useEffect } from "react";
import Home from "./components/Home";
import Question from "./components/Question";
import Result from "./components/Result";
import QuizContainer from "./components/QuizContainer";
import Timer from "./components/Timer";
import ProgressBar from "./components/ProgressBar";

const QUIZ_DATA = {
  HTML: [
    {
      question: "HTML stands for?",
      options: [
        "Hyper Tool Markup Language",
        "Hyper Text Markup Language",
        "High Text Markup Language",
        "Hyperlinks Text Mark Language",
      ],
      correctAnswer: 1,
    },
    {
      question: "Which tag is used for links?",
      options: ["<a>", "<link>", "<href>", "<p>"],
      correctAnswer: 0,
    },
    {
      question: "Which HTML tag is used to define a paragraph?",
      options: ["<p>", "<para>", "<paragraph>", "<text>"],
      correctAnswer: 0,
    },
    {
      question:
        "Which attribute is used to provide a unique identifier to an element?",
      options: ["class", "id", "name", "ref"],
      correctAnswer: 1,
    },
    {
      question: "Which tag is used to create a hyperlink in HTML?",
      options: ["<link>", "<a>", "<href>", "<hyperlink>"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following is NOT a semantic HTML tag?",
      options: ["<article>", "<section>", "<div>", "<footer>"],
      correctAnswer: 2,
    },
    {
      question: "Which tag is used to display an image?",
      options: ["<src>", "<image>", "<img>", "<picture>"],
      correctAnswer: 2,
    },
    {
      question:
        "Which attribute is used to define alternative text for an image?",
      options: ["alt", "title", "src", "text"],
      correctAnswer: 0,
    },
    {
      question: "Which tag is used to define an unordered list?",
      options: ["<ul>", "<ol>", "<li>", "<list>"],
      correctAnswer: 0,
    },
    {
      question: "Which attribute specifies inline CSS styles for an element?",
      options: ["css", "style", "class", "design"],
      correctAnswer: 1,
    },
  ],
  React: [
    {
      question: "React is a ____",
      options: ["Framework", "Library", "Language", "Tool"],
      correctAnswer: 1,
    },
    {
      question: "Which hook is used for state?",
      options: ["useEffect", "useState", "useRef", "useMemo"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following is used to create a React component?",
      options: ["function", "class", "Both function and class", "component()"],
      correctAnswer: 2,
    },
    {
      question:
        "What is the default method used to render React elements into the DOM?",
      options: [
        "React.render()",
        "ReactDOM.render()",
        "renderComponent()",
        "DOM.render()",
      ],
      correctAnswer: 1,
    },
    {
      question: "Which hook is used to manage state in a functional component?",
      options: ["useEffect", "useState", "useRef", "useReducer"],
      correctAnswer: 1,
    },
    {
      question:
        "Which of the following is used to pass data from parent to child?",
      options: ["state", "props", "context", "hooks"],
      correctAnswer: 1,
    },
    {
      question: "What is JSX in React?",
      options: [
        "A syntax extension to JavaScript",
        "A CSS framework",
        "A database query language",
        "A state management tool",
      ],
      correctAnswer: 0,
    },
    {
      question: "Which method is used to update the state in class components?",
      options: [
        "setState()",
        "updateState()",
        "changeState()",
        "modifyState()",
      ],
      correctAnswer: 0,
    },
    {
      question:
        "Which lifecycle method is called after the component is mounted?",
      options: [
        "componentDidMount()",
        "componentWillMount()",
        "componentWillUpdate()",
        "render()",
      ],
      correctAnswer: 0,
    },
    {
      question: "Which of the following is NOT a feature of React?",
      options: [
        "Virtual DOM",
        "One-way data binding",
        "Two-way data binding",
        "Reusable components",
      ],
      correctAnswer: 2,
    },
  ],
  Java: [
    {
      question: "Java is ____",
      options: ["Procedural", "Object Oriented", "Scripting", "Markup"],
      correctAnswer: 1,
    },
    {
      question: "Which keyword is used to inherit a class?",
      options: ["this", "super", "extends", "implements"],
      correctAnswer: 2,
    },
    {
      question: "Which of these is NOT a Java feature?",
      options: [
        "Object Oriented",
        "Platform Independent",
        "Use of pointers",
        "Secure",
      ],
      correctAnswer: 2,
    },
    {
      question: "Which method is the entry point of a Java program?",
      options: ["start()", "run()", "main()", "init()"],
      correctAnswer: 2,
    },
    {
      question: "Which keyword is used to create an object in Java?",
      options: ["class", "object", "new", "create"],
      correctAnswer: 2,
    },
    {
      question: "Which of these is a valid access modifier?",
      options: ["visible", "friendly", "protected", "package"],
      correctAnswer: 2,
    },
    {
      question: "Which concept allows method overloading?",
      options: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"],
      correctAnswer: 2,
    },
    {
      question: "Which keyword is used to inherit interfaces?",
      options: ["extends", "implements", "inherits", "interface"],
      correctAnswer: 1,
    },
    {
      question: "Which exception is checked at compile time?",
      options: [
        "NullPointerException",
        "ArithmeticException",
        "IOException",
        "ArrayIndexOutOfBoundsException",
      ],
      correctAnswer: 2,
    },
    {
      question: "Which collection does NOT allow duplicate elements?",
      options: ["List", "ArrayList", "Set", "LinkedList"],
      correctAnswer: 2,
    },
  ],
};

const TIME_LIMIT = 15;

function App() {
  const [screen, setScreen] = useState("home");
  const [topic, setTopic] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [scores, setScores] = useState({});

  useEffect(() => {
    if (screen !== "quiz") return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, screen]);

  const startQuiz = (selectedTopic) => {
    setTopic(selectedTopic);
    setQuestions(QUIZ_DATA[selectedTopic]);
    setScreen("quiz");
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setTimeLeft(TIME_LIMIT);
  };

  const handleNext = () => {
    if (selected === questions[currentQ].correctAnswer) {
      setScore((prev) => prev + 1);
    }

    setSelected(null);
    setTimeLeft(TIME_LIMIT);

    if (currentQ === questions.length - 1) {
      setScores((prev) => ({
        ...prev,
        [topic]:
          score + (selected === questions[currentQ].correctAnswer ? 1 : 0),
      }));
      setScreen("result");
    } else {
      setCurrentQ((prev) => prev + 1);
    }
  };

  const goHome = () => setScreen("home");

  return (
    <QuizContainer>
      {screen === "home" && (
        <Home quizData={QUIZ_DATA} startQuiz={startQuiz} scores={scores} />
      )}

      {screen === "quiz" && (
        <>
          <ProgressBar current={currentQ + 1} total={questions.length} />
          <Timer timeLeft={timeLeft} />

          <Question
            data={questions[currentQ]}
            currentQ={currentQ}
            total={questions.length}
            selected={selected}
            setSelected={setSelected}
            handleNext={handleNext}
            isLast={currentQ === questions.length - 1}
          />
        </>
      )}

      {screen === "result" && (
        <Result score={score} total={questions.length} restartQuiz={goHome} />
      )}
    </QuizContainer>
  );
}

export default App;
