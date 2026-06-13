import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">1</span>
        <strong>Counter</strong>
      </div>
      <div className="card-body">
        <h1 className="display-4 fw-bold text-primary mb-1">{count}</h1>
        <p className="text-muted small mb-3">Current count</p>
        <div className="d-flex gap-2">
          <button className="btn btn-primary" onClick={() => setCount(c => c + 1)}>+ Increment</button>
        </div>
      </div>
    </div>
  );
}

function ControlledInput() {
  const [text, setText] = useState("");
  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">2</span>
        <strong>Controlled Input Field</strong>
      </div>
      <div className="card-body">
        <input
          type="text"
          className="form-control mb-3"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <div>
          <span className="fw-medium">Imput text: {text}</span>
        </div>
      </div>
    </div>
  );
}

function ToggleVisibility() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">3</span>
        <strong>Toggle Visibility</strong>
      </div>
      <div className="card-body">
        <button
          className={`btn ${visible ? "btn-outline-secondary" : "btn-primary"} mb-3`}
          onClick={() => setVisible(v => !v)}
        >
          {visible ? "Hide" : "Show"}
        </button>
        {visible && (
          <div className="alert alert-primary mb-0">
            Toggle me!
          </div>
        )}
      </div>
    </div>
  );
}

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos(prev => [...prev, trimmed]);
    setInput("");
  };

  const deleteTodo = idx => setTodos(prev => prev.filter((_, i) => i !== idx));

  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">4</span>
        <strong>Todo List</strong>
      </div>
      <div className="card-body">
        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Add a new task…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addTodo()}
          />
          <button className="btn btn-primary" onClick={addTodo}>Add</button>
        </div>
          <ul className="list-group">
            {todos.map((todo, i) => (
              <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
                {todo}
                <button className="btn btn-sm btn-outline-danger" onClick={() => deleteTodo(i)}>Delete</button>
              </li>
            ))}
          </ul>
      </div>
    </div>
  );
}

const COLOR_OPTIONS = [
  { label: "Red",    value: "#dc3545" },
  { label: "Blue",   value: "#0d6efd" },
  { label: "Green",  value: "#198754" },
  { label: "Yellow", value: "#ffc107" },
  { label: "Purple", value: "#6f42c1" },
  { label: "Cyan",   value: "#0dcaf0" },
];

function ColorSwitcher() {
  const [color, setColor] = useState(COLOR_OPTIONS[0].value);
  const label = COLOR_OPTIONS.find(c => c.value === color)?.label ?? "";

  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">5</span>
        <strong>Color Switcher</strong>
      </div>
      <div className="card-body">
        <div
          className="rounded mb-3 d-flex align-items-center justify-content-center fw-semibold text-white"
          style={{ backgroundColor: color, height: "100px", transition: "background-color 0.4s ease" }}
        >
          {label}
        </div>
        <select
          className="form-select"
          value={color}
          onChange={e => setColor(e.target.value)}
        >
          {COLOR_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

const ITEMS = [
  "React", "useState", "useEffect", "useRef", "useContext",
  "useMemo", "useCallback", "useReducer", "TypeScript", "Tailwind CSS",
  "Next.js", "Vite", "Redux", "Zustand", "React Router",
];

function highlight(text, query) {
  if (!query) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark>{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

function SearchFilter() {
  const [query, setQuery] = useState("");
  const filtered = ITEMS.filter(item => item.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">6</span>
        <strong>Search Filter</strong>
      </div>
      <div className="card-body">
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Search items…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        {filtered.length === 0 ? (
          <p className="text-muted text-center mb-0">No items match "{query}".</p>
        ) : (
          <ul className="list-group">
            {filtered.map(item => (
              <li key={item} className="list-group-item">
                {highlight(item, query)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const INITIAL_DRAG_ITEMS = [
  "Learn React basics",
  "Master hooks",
  "Style with CSS",
  "Handle state updates",
  "Manage side effects",
  "Deploy your app",
];

function DragDropList() {
  const [items, setItems] = useState(INITIAL_DRAG_ITEMS);
  const [draggingItem, setDraggingItem] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  const handleDragStart = idx => setDraggingItem(idx);

  const handleDragOver = (e, idx) => {
    e.preventDefault();
    setDragOverIndex(idx);
  };

  const handleDrop = (e, dropIdx) => {
    e.preventDefault();
    if (draggingItem === null || draggingItem === dropIdx) return;
    setItems(prev => {
      const next = [...prev];
      const [moved] = next.splice(draggingItem, 1);
      next.splice(dropIdx, 0, moved);
      return next;
    });
    setDraggingItem(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggingItem(null);
    setDragOverIndex(null);
  };

  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">7</span>
        <strong>Drag and Drop List</strong>
      </div>
      <div className="card-body">
        <ul className="list-group">
          {items.map((item, i) => (
            <li
              key={item}
              className={[
                "list-group-item list-group-item-action d-flex align-items-center gap-2",
                draggingItem === i ? "opacity-50 list-group-item-primary" : "",
                dragOverIndex === i && draggingItem !== i ? "list-group-item-warning" : "",
              ].join(" ")}
              style={{ cursor: "grab" }}
              draggable
              onDragStart={() => handleDragStart(i)}
              onDragOver={e => handleDragOver(e, i)}
              onDrop={e => handleDrop(e, i)}
              onDragEnd={handleDragEnd}
            >
              <span className="text-muted">⠿</span>
              <span className="badge bg-secondary me-1">{i + 1}</span>
              {item}
            </li>
          ))}
        </ul>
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
          Exercise 12
        </p>
        <h1 className="fw-bold mb-1">React useState Hook</h1>

        <Counter />
        <ControlledInput />
        <ToggleVisibility />
        <TodoList />
        <ColorSwitcher />
        <SearchFilter />
        <DragDropList />
      </div>
    </>
  );
}
