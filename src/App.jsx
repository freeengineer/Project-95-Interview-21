import React, { useState } from "react";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import "./index.css";

function App() {
  // KODUNUZ BURAYA GELECEK
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/protectedPage" element={<ProtectedPage />} />
      </Routes>
    </BrowserRouter>
  );
}

const Home = () => {
  // KODUNUZ BURAYA GELECEK
  return (
    <div className="mainpage">
      <h1>Ana Sayfa</h1>
      <Link to="/protectedPage">
        <button>Korumalı Sayfaya Git</button>
      </Link>
    </div>
  );
};

const ProtectedPage = () => {
  //  KODUNUZ BURAYA GELECEK
  const [verified, setVerified] = useState(false);

  return (
    <div className="veripage">
      <h1>Korumalı Sayfa</h1>
      {!verified ? (
        <Captcha onSuccess={() => setVerified(true)} />
      ) : (
        <div className="text">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus
            sapiente eligendi quod delectus nisi et placeat dolorem libero
            expedita cumque eaque tempora in fugiat quis repellendus vitae
            dignissimos, officia perspiciatis aliquam pariatur! Eligendi ducimus
            nam neque vitae maiores voluptatum ex aliquid aperiam! Vitae nihil
            accusamus inventore odio ullam iste magnam? Lorem ipsum dolor, sit
            amet consectetur adipisicing elit. Dolorem at necessitatibus veniam
            quos nam amet inventore placeat saepe, similique, molestias
            doloremque cumque quibusdam nihil fuga sint facere commodi rem ut?
          </p>
        </div>
      )}
    </div>
  );
};

const Captcha = ({ onSuccess }) => {
  //  KODUNUZ BURAYA GELECEK
  const [question, setQuestion] = useState(() => {
    return Math.floor(Math.random() * 6) + 1;
  });
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const numbers = [1, 2, 3, 4, 5, 6];

  const handleSubmit = () => {
    if (parseInt(selected) === question) {
      onSuccess();
    } else {
      setError("Yanlış seçim, tekrar deneyin!");
    }
  };

  return (
    <div className="redir">
      <p>Lütfen {question} sayısını seçin:</p>
      <div className="slc">
        {numbers.map((num) => (
          <button
            key={num}
            onClick={() => setSelected(num)}
            style={{
              padding: "10px",
              border: selected === num ? "1px solid green" : "1px solid gray",
            }}
          >
            {num}
          </button>
        ))}
      </div>
      <button onClick={handleSubmit} className="apply">
        Doğrula
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default App;
