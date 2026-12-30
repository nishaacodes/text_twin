
import { useRef, useState } from "react";
import "./App.css";

function PhoneIllustration({ step, description }) {
  return (
    <div className="illustration">
      <div className="phone">
        <div className="phone-top">
          <span>9:41</span>
          <span>● ● ●</span>
        </div>

        <div className="phone-header">
          <span>‹</span>
          <strong>WhatsApp</strong>
          <span>⋮</span>
        </div>

        <div className="phone-screen">
          {step === 1 && (
            <>
              <div className="fake-chat">Alex <span>10:32 AM</span></div>
              <div className="fake-message">Hey! How are you?</div>
              <div className="fake-message outgoing">I'm good!</div>
              <div className="highlight">Tap the three dots ⋮</div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="menu-item">New group</div>
              <div className="menu-item">New broadcast</div>
              <div className="menu-item">Linked devices</div>
              <div className="menu-item">Starred messages</div>
              <div className="menu-item highlighted">More →</div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="menu-item">Report</div>
              <div className="menu-item">Block</div>
              <div className="menu-item">Clear chat</div>
              <div className="menu-item highlighted">Export chat</div>
            </>
          )}

          {step === 4 && (
            <>
              <div className="dialog">
                <strong>Export chat</strong>
                <p>Without media</p>
                <p className="highlighted">Include media</p>
              </div>
              <div className="highlight">Choose Without media</div>
            </>
          )}
        </div>
      </div>
      <p className="illustration-caption">{description}</p>
    </div>
  );
}

const androidSteps = [
  "Open the WhatsApp conversation you want to use.",
  "Tap the three dots in the top-right corner. Select More.",
  "Tap Export chat.",
  "Choose Without media. Then save or share the exported file."
];

const iphoneSteps = [
  "Open the WhatsApp conversation you want to use.",
  "Tap the contact's name or group name at the top.",
  "Scroll down and tap Export chat.",
  "Choose Without media, then save the exported file."
];

function App() {
  const [platform, setPlatform] = useState("android");
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const fileInput = useRef(null);

  const steps = platform === "android"
    ? androidSteps
    : iphoneSteps;

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    setError("");
    setSelectedFile(null);

    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".txt")) {
      setError("Please upload the .txt file from your WhatsApp export.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  }

  
async function handleContinue() {
  if (!selectedFile) {
    setError("Please select your WhatsApp .txt file first.");
    return;
  }

  setError("");

  const formData = new FormData();
  formData.append("file", selectedFile);

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/upload-chat",
      {
        method: "POST",
        body: formData
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Upload failed");
    }

    alert(
      `${data.message}\nFile: ${data.filename}\nSize: ${data.file_size_bytes} bytes`
    );

  } catch (error) {
    setError(error.message || "Could not connect to the backend.");
  }
}


  return (
    <main className="page">
      <nav className="navbar">
        <div className="brand">TextTwin<span>.</span></div>
        <span className="nav-label">Your words, your twin.</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">LET'S GET STARTED</p>
        <h1>Teach your twin<br />how you talk.</h1>
        <p className="subtitle">
          First, give us a WhatsApp chat export.
          We'll use your messages to understand your writing style.
        </p>
      </section>

      <section className="upload-section">
        <div className="section-heading">
          <span className="step-number">01</span>
          <div>
            <h2>Export your WhatsApp chat</h2>
            <p>Follow the instructions for your phone.</p>
          </div>
        </div>

        <div className="tabs">
          <button
            className={platform === "android" ? "tab active" : "tab"}
            onClick={() => setPlatform("android")}
          >
            Android
          </button>

          <button
            className={platform === "iphone" ? "tab active" : "tab"}
            onClick={() => setPlatform("iphone")}
          >
            iPhone
          </button>
        </div>

        <div className="instructions">
          {steps.map((step, index) => (
            <article className="instruction-card" key={`${platform}-${index}`}>
              <div className="instruction-copy">
                <span className="number">{index + 1}</span>
                <p>{step}</p>
              </div>

              {platform === "android" && (
                <PhoneIllustration
                  step={index + 1}
                  description={`Step ${index + 1}`}
                />
              )}

              {platform === "iphone" && (
                <div className="iphone-visual">
                  <div className="iphone-screen">
                    <div className="iphone-notch" />
                    <span className="iphone-step">{index + 1}</span>
                    <strong>
                      {[
                        "Your conversation",
                        "Contact information",
                        "Export chat",
                        "Without media"
                      ][index]}
                    </strong>
                    <p>
                      {[
                        "Open the chat you want to export.",
                        "Tap the name at the top of the chat.",
                        "Find and select Export chat.",
                        "Select Without media."
                      ][index]}
                    </p>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>

        {platform === "iphone" && (
          <div className="notice">
            <strong>iPhone users:</strong> WhatsApp exports your chat as a ZIP
            file. Extract the ZIP on your computer and upload the .txt file
            inside it.
          </div>
        )}

        <div className="notice">
          <strong>Important:</strong> Choose <b>Without media</b>.
          We only need the text of your conversation.
        </div>
      </section>

      <section className="file-section">
        <div className="section-heading">
          <span className="step-number">02</span>
          <div>
            <h2>Upload your chat file</h2>
            <p>Choose the .txt file you just exported.</p>
          </div>
        </div>

        <input
          ref={fileInput}
          type="file"
          accept=".txt,text/plain"
          hidden
          onChange={handleFileChange}
        />

        <button
          className="file-picker"
          onClick={() => fileInput.current?.click()}
        >
          <span className="upload-icon">↑</span>
          <strong>Choose a .txt file</strong>
          <span>Click to browse your computer</span>
        </button>

        {selectedFile && (
          <div className="selected-file">
            <span>📄</span>
            <div>
              <strong>{selectedFile.name}</strong>
              <p>{(selectedFile.size / 1024).toFixed(1)} KB</p>
            </div>
            <button
              className="remove-file"
              onClick={() => {
                setSelectedFile(null);
                if (fileInput.current) fileInput.current.value = "";
              }}
            >
              Remove
            </button>
          </div>
        )}

        {error && <p className="error">{error}</p>}

        <button className="continue-button" onClick={handleContinue}>
          Continue →
        </button>

        <p className="privacy-note">
          Your chat is private. We'll ask you to confirm which participant
          you are before analysing any messages.
        </p>
      </section>
    </main>
  );
}

export default App;
