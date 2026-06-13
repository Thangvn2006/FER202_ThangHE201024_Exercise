import { useReducer } from "react";
import {
  FaPlus, FaMinus, FaRedo, FaCheck, FaArrowRight,
  FaTrophy, FaQuestion, FaBolt,
} from "react-icons/fa";

function counterReducer(state, action) {
  switch (action.type) {
    case "INCREMENT": return { count: state.count + 1 };
    case "DECREMENT": return { count: state.count - 1 };
    case "RESET":     return { count: 0 };
    default:          return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  const color =
    state.count > 0 ? "text-success" :
    state.count < 0 ? "text-danger"  : "text-secondary";

  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">Ex 01</span>
        <strong>Counter with useReducer</strong>
      </div>
      <div className="card-body text-center">
        <div className={`display-3 fw-bold mb-1 ${color}`}>{state.count}</div>
        <p className="text-muted small mb-4">Dispatch actions to update state</p>
        <div className="d-flex justify-content-center gap-2">
          <button
            className="btn btn-outline-danger d-flex align-items-center gap-2"
            onClick={() => dispatch({ type: "DECREMENT" })}
          >
            <FaMinus /> Decrement
          </button>
          <button
            className="btn btn-outline-secondary d-flex align-items-center gap-2"
            onClick={() => dispatch({ type: "RESET" })}
          >
            <FaRedo /> Reset
          </button>
          <button
            className="btn btn-outline-success d-flex align-items-center gap-2"
            onClick={() => dispatch({ type: "INCREMENT" })}
          >
            <FaPlus /> Increment
          </button>
        </div>

        {/* Action log */}
        <div className="mt-4 text-start">
          <p className="small fw-semibold text-muted mb-1">Reducer logic:</p>
          <pre className="bg-light border rounded p-3 small mb-0" style={{ fontSize: "12px" }}>
{`counterReducer(state, action):
  INCREMENT → count + 1
  DECREMENT → count - 1
  RESET     → count = 0`}
          </pre>
        </div>
      </div>
    </div>
  );
}

const initialState = {
  questions: [
    {
      id: 1,
      question: "What is the capital of Australia?",
      options: ["Sydney", "Canberra", "Melbourne", "Perth"],
      answer: "Canberra",
    },
    {
      id: 2,
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      id: 3,
      question: "What is the largest ocean on Earth?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      answer: "Pacific",
    },
    {
      id: 4,
      question: "Which language is primarily used for React development?",
      options: ["Python", "Java", "JavaScript", "Ruby"],
      answer: "JavaScript",
    },
    {
      id: 5,
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "HyperText Machine Language",
        "HighText Markup Language",
        "HyperTransfer Markup Language",
      ],
      answer: "HyperText Markup Language",
    },
  ],
  currentQuestion: 0,
  selectedOption: "",
  score: 0,
  showScore: false,
};

function reducer(state, action) {
  switch (action.type) {

    case "SELECT_OPTION":
      return { ...state, selectedOption: action.payload };

    case "NEXT_QUESTION": {
      const isCorrect =
        state.selectedOption === state.questions[state.currentQuestion].answer;
      const newScore = isCorrect ? state.score + 1 : state.score;
      const nextQuestion = state.currentQuestion + 1;
      const isLast = nextQuestion >= state.questions.length;
      return {
        ...state,
        score: newScore,
        selectedOption: "",
        currentQuestion: isLast ? state.currentQuestion : nextQuestion,
        showScore: isLast,
      };
    }

    case "RESTART_QUIZ":
      return { ...initialState };

    default:
      return state;
  }
}

function QuestionBank() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { questions, currentQuestion, selectedOption, score, showScore } = state;
  const current = questions[currentQuestion];
  const total = questions.length;
  const progress = Math.round((currentQuestion / total) * 100);

  const handleOptionSelect = (option) =>
    dispatch({ type: "SELECT_OPTION", payload: option });

  const handleNextQuestion = () =>
    dispatch({ type: "NEXT_QUESTION" });

  const handleRestartQuiz = () =>
    dispatch({ type: "RESTART_QUIZ" });

  // Show score screen
  if (showScore) {
    const pct = Math.round((score / total) * 100);
    const grade =
      pct === 100 ? { label: "Perfect!", color: "success", icon: <FaTrophy /> } :
      pct >= 60   ? { label: "Well done!", color: "primary", icon: <FaCheck /> } :
                    { label: "Keep practicing!", color: "warning", icon: <FaBolt /> };

    return (
      <div className="card mb-4">
        <div className="card-header d-flex align-items-center gap-2">
          <span className="badge bg-primary">Ex 02</span>
          <strong>Question Bank</strong>
        </div>
        <div className="card-body text-center py-5">
          <div className={`text-${grade.color} mb-2`} style={{ fontSize: "3rem" }}>
            {grade.icon}
          </div>
          <h4 className="fw-bold mb-1">{grade.label}</h4>
          <p className="text-muted mb-4">Quiz completed</p>
          <div className={`display-4 fw-bold text-${grade.color} mb-1`}>
            {score} / {total}
          </div>
          <p className="text-muted mb-4">{pct}% correct</p>
          <div className="progress mb-4" style={{ height: "10px" }}>
            <div
              className={`progress-bar bg-${grade.color}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <button
            className="btn btn-primary d-inline-flex align-items-center gap-2"
            onClick={handleRestartQuiz}
          >
            <FaRedo /> Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz screen
  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">Ex 02</span>
        <strong>Question Bank</strong>
        <span className="ms-auto text-muted small d-flex align-items-center gap-1">
          <FaQuestion size={12} /> {currentQuestion + 1} / {total}
        </span>
      </div>
      <div className="card-body">
        {/* Progress bar */}
        <div className="progress mb-4" style={{ height: "6px" }}>
          <div className="progress-bar bg-primary" style={{ width: `${progress}%`, transition: "width 0.4s" }} />
        </div>

        {/* Score tracker */}
        <div className="d-flex justify-content-between mb-3">
          <span className="badge bg-light text-dark border d-flex align-items-center gap-1">
            <FaCheck className="text-success" size={11} /> Score: {score}
          </span>
          <span className="badge bg-light text-dark border">
            Question {currentQuestion + 1} of {total}
          </span>
        </div>

        {/* Question */}
        <h5 className="fw-semibold mb-4">{current.question}</h5>

        {/* Options */}
        <div className="d-flex flex-column gap-2 mb-4">
          {current.options.map(option => {
            const isSelected = selectedOption === option;
            return (
              <button
                key={option}
                className={`btn text-start d-flex align-items-center gap-2 ${
                  isSelected
                    ? "btn-primary"
                    : "btn-outline-secondary"
                }`}
                onClick={() => handleOptionSelect(option)}
              >
                <span
                  className={`rounded-circle border d-flex align-items-center justify-content-center flex-shrink-0 ${
                    isSelected ? "bg-white text-primary border-white" : "text-muted"
                  }`}
                  style={{ width: 22, height: 22, fontSize: 11 }}
                >
                  {isSelected ? <FaCheck size={10} /> : "○"}
                </span>
                {option}
              </button>
            );
          })}
        </div>

        {/* Next button */}
        <div className="d-flex justify-content-end">
          <button
            className="btn btn-primary d-flex align-items-center gap-2"
            onClick={handleNextQuestion}
            disabled={!selectedOption}
          >
            {currentQuestion + 1 === total ? (
              <><FaTrophy /> Finish Quiz</>
            ) : (
              <><FaArrowRight /> Next Question</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Root App
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
      />
      <div className="container py-5" style={{ maxWidth: "720px" }}>
        <p className="text-primary fw-semibold text-uppercase small mb-1" style={{ letterSpacing: "0.1em" }}>
          Exercise 15
        </p>
        <h1 className="fw-bold mb-1">React useReducer Hook</h1>
        <Counter />
        <QuestionBank />
      </div>
    </>
  );
}
