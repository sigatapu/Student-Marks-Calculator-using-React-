import React, { useState } from "react";

const App = () => {
  const s = "Enter the marks for ";

  // Subject marks
  const [telugu, setTelugu] = useState(0);
  const [hindi, setHindi] = useState(0);
  const [english, setEnglish] = useState(0);
  const [maths, setMaths] = useState(0);
  const [science, setScience] = useState(0);
  const [social, setSocial] = useState(0);

  // Results
  const [total, setTotal] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [cgpa, setCgpa] = useState(0);

  function getResult() {
    // ✅ Check if passed (all >= 35)
    const pass =
      telugu >= 35 &&
      hindi >= 35 &&
      english >= 35 &&
      maths >= 35 &&
      science >= 35 &&
      social >= 35;

    const t = telugu + hindi + english + maths + science + social;
    setTotal(t);

    if (!pass) {
      alert("Sorry, the student has failed");
      setPercentage(0);
      setCgpa(0);
    } else {
      const p = t / 6;
      const p1 = Math.round(p * 10) / 10;
      setPercentage(p1);

      const c = p / 10;
      const c1 = Math.round(c * 10) / 10;
      setCgpa(c1);
    }
  }

  return (
    <div className="bg-container">
      <div className="subjects-marks">
        <div className="subjects">
          <div>{s}Telugu</div>
          <input type="text" onChange={(e) => setTelugu(Number(e.target.value))} />
        </div>
        <div className="subjects">
          <div>{s}Hindi</div>
          <input type="text" onChange={(e) => setHindi(Number(e.target.value))} />
        </div>
        <div className="subjects">
          <div>{s}English</div>
          <input type="text" onChange={(e) => setEnglish(Number(e.target.value))} />
        </div>
        <div className="subjects">
          <div>{s}Maths</div>
          <input type="text" onChange={(e) => setMaths(Number(e.target.value))} />
        </div>
        <div className="subjects">
          <div>{s}Science</div>
          <input type="text" onChange={(e) => setScience(Number(e.target.value))} />
        </div>
        <div className="subjects">
          <div>{s}Social</div>
          <input type="text" onChange={(e) => setSocial(Number(e.target.value))} />
        </div>

        <button onClick={getResult}>Get results</button>
      </div>

      <div className="result">
        <p className="lower" >Your Total is : <span>{total}</span></p>
        <p className="lower">Your Percentage is : <span>{percentage}</span></p>
        <p className="lower">Your CGPA is : <span>{cgpa}</span></p>
      </div>
    </div>
  );
};

export default App;
