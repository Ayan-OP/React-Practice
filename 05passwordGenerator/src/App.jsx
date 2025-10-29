import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false); 
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let generatedPassword = "";

    if (numberAllowed) chars += "0123456789";
    if (characterAllowed) chars += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      generatedPassword += chars[randomIndex];
    }
    setPassword(generatedPassword);
    setCopied(false); 
  }, [length, numberAllowed, characterAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    setCopied(true);
    passwordRef.current?.select();
    // For mobile devices:
    // passwordRef.current?.setSelectionRange(0, 99999);
    window.navigator.clipboard.writeText(password);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }, [password]); 

  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-6 text-orange-500 bg-gray-700">
        <h1 className="text-2xl font-bold text-center text-white mb-4">
          Password Generator
        </h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-white text-gray-900"
            placeholder="password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className={`
              outline-none text-white px-3 py-0.5 shrink-0 transition-all duration-200
              ${copied ? 'bg-green-600' : 'bg-blue-700 hover:bg-blue-800'} 
              active:scale-95 active:ring-2 active:ring-blue-400 active:ring-opacity-75
              cursor-pointer font-medium
            `}
          >
            {copied ? 'Copied!' : 'Copy'} 
          </button>
        </div>
        <div className="flex text-sm gap-x-4">
          <div className="flex items-center gap-x-2">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer accent-blue-500" 
              onChange={(e) => setLength(e.target.value)}
              id="lengthSlider"
            />
            <label
              htmlFor="lengthSlider"
              className="text-white whitespace-nowrap"
            >
              Length:{" "}
              <span className="text-orange-500 font-bold">{length}</span>
            </label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
              className="cursor-pointer accent-blue-500" 
            />
            <label htmlFor="numberInput" className="text-white cursor-pointer">
              Numbers
            </label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={characterAllowed}
              id="charInput"
              onChange={() => {
                setCharacterAllowed((prev) => !prev);
              }}
              className="cursor-pointer accent-blue-500" 
            />
            <label htmlFor="charInput" className="text-white cursor-pointer">
              Characters
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;