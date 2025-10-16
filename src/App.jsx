import React, { useState, useEffect } from 'react';
import "./app.css";

//로컬스토리지
const STORAGE_KEY = "running-tracker";

function Item({ item, onModify, onDelete }) {
  const total = (Number(item.run) || 0) + (Number(item.walk) || 0);
  return (
    <div className="record-item">
      <div>{item.date}</div>
      <div>{item.run}</div>
      <div>{item.walk}</div>
      <div>{item.rest}</div>
      <div><span>{total}</span></div>
      <button onClick={() => onModify(item.id)}>수정</button>
      <button onClick={() => onDelete(item.id)}>삭제</button>
    </div>
  );
}

function App() {
//로컬스토리지
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // const [items, setItems] = useState([]);
  const [date, setDate] = useState("");
  const [run, setRun] = useState("");
  const [walk, setWalk] = useState("");
  const [rest, setRest] = useState("");

  // 로컬스토리지 변경 저장
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      console.log();
    }
  }, [items]);
  
  const handleSubmit = (e) => {
    e.preventDefault();                
    // if (!date) return alert("날짜를 입력하세요!");                 

    const newItem = {
      // id: crypto.randomUUID?.() ?? Date.now(),
      id: Date.now(),
      date,
      run: Math.max(0, Number(run) || 0),
      walk: Math.max(0, Number(walk) || 0),
      rest: Math.max(0, Number(rest) || 0),
    };

    setItems((prev) => [...prev, newItem]);

    // 입력 초기화
    setDate("");
    setRun("");
    setWalk("");
    setRest("");
  };

  const modifyItem = (id) => {
     setItems(id);
  }

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="app">
    <header>
      <h1>Running Tracker 🏃‍♂️</h1>
      <div><span>정렬기준:</span> <input type="radio" value="total" name="align"></input><span>총 거리</span> <input type="radio" value="running"  name="align"></input><span> 러닝</span> </div>
    </header>

    <main>
      <section>
        <form onSubmit={handleSubmit} className="record-list">
          <div>
            <label>날짜</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label>러닝(km)</label>
            <input type="number" value={run} onChange={(e) => setRun(e.target.value)}/>
          </div>
          <div>         
            <label>워킹(km)</label>
            <input type="number" value={walk} onChange={(e) => setWalk(e.target.value)}/>
          </div>
          <div>
            <label>휴식(hr)</label>
            <input type="number" value={rest} onChange={(e) => setRest(e.target.value)}/>
          </div>
          
          {/* <div>
            <label>토탈(hr)</label>
            <input type="number" value={total} onChange={(e) => setTotal(e.target.value)}/>
          </div> */}
          
          <button type="submit">운동 기록</button>
        </form>
      </section>

      <section>
        <label className="record-item label">
          <div>날짜</div>
          <div>러닝(km)</div>
          <div>워킹(km)</div>
          <div>휴식(분)</div>
          <div>총합(km)</div>
          <div></div>
          <div></div>
        </label>

        {items.map((i) => (
          <Item key={i.id} item={i} onModify ={modifyItem} onDelete ={deleteItem}/>
        ))}
      </section>

    </main>
    </div>
  );
}

export default App;