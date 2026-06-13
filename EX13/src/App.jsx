import { useState, useEffect } from "react";

function UserPosts() {
  const [userId, setUserId] = useState(1);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
      const data = await response.json();
      setPosts(data);
      setLoading(false);
    };
    fetchData();
  }, [userId]);

  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">Ex 01</span>
        <strong>Data Fetching</strong>
      </div>
      <div className="card-body">
        <div className="d-flex align-items-center gap-2 mb-4">
          <label className="form-label mb-0 fw-medium">User ID:</label>
          <select
            className="form-select w-auto"
            value={userId}
            onChange={e => setUserId(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5].map(id => (
              <option key={id} value={id}>User {id}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading…</span>
            </div>
            <p className="text-muted mt-2 mb-0">Fetching posts…</p>
          </div>
        ) : (
          <div className="list-group" style={{ maxHeight: "320px", overflowY: "auto" }}>
            {posts.map(post => (
              <div key={post.id} className="list-group-item">
                <h6 className="mb-1 text-capitalize">{post.title}</h6>
                <p className="mb-0 text-muted small">{post.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CountdownTimer({ initialValue = 30 }) {
  const [timeRemaining, setTimeRemaining] = useState(initialValue);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started || timeRemaining <= 0) return;

    const timerId = setInterval(() => {
      setTimeRemaining(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeRemaining, started]);

  const reset = () => {
    setTimeRemaining(initialValue);
    setStarted(false);
  };

  const percent = Math.round((timeRemaining / initialValue) * 100);
  const barColor = timeRemaining > initialValue * 0.5
    ? "bg-success"
    : timeRemaining > initialValue * 0.2
    ? "bg-warning"
    : "bg-danger";

  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">Ex 02</span>
        <strong>Countdown Timer</strong>
      </div>
      <div className="card-body text-center">
        <h2 className="display-4 fw-bold mb-1">
          {timeRemaining <= 0 ? "⏰" : timeRemaining}
        </h2>
        <p className="text-muted mb-3">
          {timeRemaining <= 0 ? "Time's up!" : `Time Remaining: ${timeRemaining}`}
        </p>
        <div className="progress mb-4" style={{ height: "10px" }}>
          <div
            className={`progress-bar ${barColor} transition`}
            style={{ width: `${percent}%`, transition: "width 0.9s linear" }}
          />
        </div>
        <div className="d-flex justify-content-center gap-2">
          {!started && timeRemaining > 0 && (
            <button className="btn btn-success" onClick={() => setStarted(true)}>▶ Start</button>
          )}
          {started && timeRemaining > 0 && (
            <button className="btn btn-warning" onClick={() => setStarted(false)}>⏸ Pause</button>
          )}
          <button className="btn btn-outline-secondary" onClick={reset}>↺ Reset</button>
        </div>
      </div>
    </div>
  );
}

function WindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const category =
    windowSize.width >= 1200 ? { label: "XL — Extra Large", color: "success" }
    : windowSize.width >= 992 ? { label: "LG — Large", color: "primary" }
    : windowSize.width >= 768 ? { label: "MD — Medium", color: "info" }
    : windowSize.width >= 576 ? { label: "SM — Small", color: "warning" }
    : { label: "XS — Extra Small", color: "danger" };

  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">Ex 03</span>
        <strong>Window Resize Listener</strong>
      </div>
      <div className="card-body">
        <p className="text-muted mb-3">Resize the browser window to see it update in real time.</p>
        <div className="row g-3 mb-3">
          <div className="col-6">
            <div className="border rounded p-3 text-center">
              <div className="fs-2 fw-bold text-primary">{windowSize.width}</div>
              <div className="text-muted small">Width (px)</div>
            </div>
          </div>
          <div className="col-6">
            <div className="border rounded p-3 text-center">
              <div className="fs-2 fw-bold text-primary">{windowSize.height}</div>
              <div className="text-muted small">Height (px)</div>
            </div>
          </div>
        </div>
        <div className="text-center">
          <span className={`badge bg-${category.color} fs-6 px-3 py-2`}>{category.label}</span>
        </div>
        <p className="text-muted text-center small mt-2 mb-0">
          Window size: {windowSize.width} x {windowSize.height}
        </p>
      </div>
    </div>
  );
}

const VALIDATORS = [
  {
    label: "Email",
    placeholder: "you@example.com",
    fn: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    error: "Please enter a valid email address.",
  },
  {
    label: "Password (min 8 chars)",
    placeholder: "Enter password…",
    fn: v => v.length >= 8,
    error: "Password must be at least 8 characters.",
    type: "password",
  },
  {
    label: "Phone (digits only)",
    placeholder: "0123456789",
    fn: v => /^\d{10,11}$/.test(v),
    error: "Phone must be 10–11 digits.",
  },
];

function ValidatedInput({ label, placeholder, validationFunction, errorMessage, type = "text" }) {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);

  const isValid = touched ? validationFunction(value) : true;

  const inputClass = !touched
    ? "form-control"
    : isValid
    ? "form-control is-valid"
    : "form-control is-invalid";

  return (
    <div className="mb-3">
      <label className="form-label fw-medium">{label}</label>
      <input
        type={type}
        className={inputClass}
        placeholder={placeholder}
        value={value}
        onChange={e => { setTouched(true); setValue(e.target.value); }}
      />
      {touched && isValid && <div className="valid-feedback">Đúng rồi!</div>}
      {touched && !isValid && <div className="invalid-feedback">{errorMessage}</div>}
    </div>
  );
}

function FormValidation() {
  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">Ex 04</span>
        <strong>Form Input Validation</strong>
      </div>
      <div className="card-body">
        {VALIDATORS.map(v => (
          <ValidatedInput
            key={v.label}
            label={v.label}
            placeholder={v.placeholder}
            validationFunction={v.fn}
            errorMessage={v.error}
            type={v.type}
          />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
      />
      <div className="container py-5" style={{ maxWidth: "720px" }}>
        <p className="text-primary fw-semibold text-uppercase small mb-1" style={{ letterSpacing: "0.1em" }}>
          Exercise 13
        </p>
        <h1 className="fw-bold mb-1">React useEffect Hook</h1>
        <p className="text-muted mb-5">4 interactive examples — side effects handled with useEffect.</p>

        <UserPosts />
        <CountdownTimer initialValue={30} />
        <WindowSize />
        <FormValidation />
      </div>
    </>
  );
}