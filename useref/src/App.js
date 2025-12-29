import { useRef } from "react";
function App() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }
  function clearInput() {
    inputRef.current.value = "";
  }
  function showInputValue() {
    alert(inputRef.current.value);
  }

  return (
    <div className="App">
      <h1>useRef Example</h1>
      <input type="text" ref={inputRef} />
      <button onClick={focusInput}>Focus Input</button>
      <button onClick={clearInput}>Clear Input</button>
      <button onClick={showInputValue}>Show Input Value</button>
    </div>
  );
}

export default App;
