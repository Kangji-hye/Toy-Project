import React, { useState } from "react";
import "./app.css";

function App() {
  const [date, setDate] = useState("");
  const [run, setRun] = useState("");
  const [walk, setWalk] = useState("");
  const [rest, setRest] = useState("");

  const [items, setItems] = useState([]);
  
  const onSubmit = () => {};

  return (
    <div className="app">
      <header>
          <h1>Running Tracker 🏃‍♂️</h1>
          {/* <div>정렬기준: <input type="radio" value="total" name="align"></input>총 거리 <input type="radio" value="running"  name="align"></input> 러닝 </div> */}
      </header>

      <main>
        <section>
          <form onSubmit={onSubmit} className="list">
            <div>
              <label>날짜</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div>
              <label>러닝(km)</label>
              <input value={run} onChange={(e) => setRun(e.target.value)}/>
            </div>
            <div>
              <label>워킹(km)</label>
              <input value={walk} onChange={(e) => setWalk(e.target.value)}/>
            </div>
            <div>
              <label>휴식(hr)</label>
              <input value={rest} onChange={(e) => setRest(e.target.value)}/>
            </div>
            <button type="submit">추가</button>
          </form>
        </section>

        <section>
          아직 기록이 없습니다. 날짜와 거리를 입력해 첫 기록을 추가해보세요!  
        </section>

      </main>
    </div>
  );
}

export default App;