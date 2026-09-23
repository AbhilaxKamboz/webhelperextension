import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Convert input into individual values
  const getItems = () => {
    return input
      .split(/\s+/)
      .map((item) => item.trim())
      .filter(Boolean);
  };

  // fg0123, fg0232
  const convertToComma = () => {
    const items = getItems();
    setOutput(items.join(", "));
  };

  // 'fg0123', 'fg0232'
  const convertToQuoted = () => {
    const items = getItems();
    setOutput(items.map((item) => `'${item}'`).join(", "));
  };

  // Clear everything
  const clearAll = () => {
    setInput("");
    setOutput("");
  };

  // Copy output
  const copyOutput = async () => {
    if (!output) return;

    await navigator.clipboard.writeText(output);
  };

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-gray-950 text-white"
          : "min-h-screen bg-gray-100 text-gray-900"
      }
    >
      {/* Header */}
      <header
        className={
          darkMode
            ? "border-b border-gray-800 bg-gray-900"
            : "border-b border-gray-200 bg-white"
        }
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold">
              Web Extension
            </h1>

            <p
              className={
                darkMode
                  ? "text-sm text-gray-400"
                  : "text-sm text-gray-500"
              }
            >
              Small text conversion tools
            </p>
          </div>

          {/* Dark Mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={
              darkMode
                ? "rounded-lg bg-gray-800 px-4 py-2 text-sm hover:bg-gray-700"
                : "rounded-lg bg-gray-200 px-4 py-2 text-sm hover:bg-gray-300"
            }
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-6 py-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_220px]">

          {/* Input */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Input
            </label>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter or paste your text here..."
              className={
                darkMode
                  ? "h-72 w-full resize-none rounded-xl border border-gray-700 bg-gray-900 p-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                  : "h-72 w-full resize-none rounded-xl border border-gray-300 bg-white p-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-500"
              }
            />
          </div>

          {/* Operations */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Operations
            </label>

            <div className="flex flex-col gap-3">

              <button
                onClick={convertToComma}
                className="rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Comma Separated
              </button>

              <button
                onClick={convertToQuoted}
                className="rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Single Quoted
              </button>

              {/* Future buttons */}
              <button
                disabled
                className={
                  darkMode
                    ? "cursor-not-allowed rounded-lg bg-gray-800 px-4 py-3 text-sm text-gray-500"
                    : "cursor-not-allowed rounded-lg bg-gray-200 px-4 py-3 text-sm text-gray-400"
                }
              >
                Operation 3
              </button>

              <button
                disabled
                className={
                  darkMode
                    ? "cursor-not-allowed rounded-lg bg-gray-800 px-4 py-3 text-sm text-gray-500"
                    : "cursor-not-allowed rounded-lg bg-gray-200 px-4 py-3 text-sm text-gray-400"
                }
              >
                Operation 4
              </button>

              <button
                onClick={clearAll}
                className={
                  darkMode
                    ? "rounded-lg border border-gray-700 px-4 py-3 text-sm font-medium hover:bg-gray-800"
                    : "rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium hover:bg-gray-100"
                }
              >
                Clear
              </button>

            </div>
          </div>
        </div>

        {/* Output */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-semibold">
              Output
            </label>

            <button
              onClick={copyOutput}
              disabled={!output}
              className={
                output
                  ? "rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                  : "cursor-not-allowed rounded-lg bg-gray-300 px-4 py-2 text-sm text-gray-500"
              }
            >
              Copy
            </button>
          </div>

          <textarea
            value={output}
            readOnly
            placeholder="Output will appear here..."
            className={
              darkMode
                ? "h-40 w-full resize-none rounded-xl border border-gray-700 bg-gray-900 p-4 text-sm text-white outline-none placeholder:text-gray-500"
                : "h-40 w-full resize-none rounded-xl border border-gray-300 bg-white p-4 text-sm text-gray-900 outline-none placeholder:text-gray-400"
            }
          />
        </div>
      </main>
    </div>
  );
}

export default App;