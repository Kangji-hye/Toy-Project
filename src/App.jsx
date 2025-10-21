import React, { useState, useEffect } from 'react';
import "./app.css";

const STORAGE_KEY = "running-tracker";

function Item({ item, onModify, onDelete }) {
  const total = (item.run || 0) + (item.walk || 0);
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
  const [date, setDate] = useState();
  const [run, setRun] = useState("");
  const [walk, setWalk] = useState("");
  const [rest, setRest] = useState("");
  const [sort, setSort] = useState("total");  

  // 로컬스토리지
  const [items, setItems] = useState(() => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  });

  // 변경된 내용 저장
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);
  
  const handleSubmit = (e) => {
    e.preventDefault();                
    // if (!date) alert("날짜를 입력하세요!") return; 
    const isDate = items.some(item => item.date === date);
    if (isDate) { 
      alert("이미 해당 날짜가 있습니다")
      return;
    }
    
    // 빈값 또는 음수 입력을 막고 , 잘못된 값 입력 시 안내 문구
    if (run < 0 || walk < 0 || rest < 0) {
      alert("0보다 작은 값은 입력할 수 없습니다.");
      return;
    }
    
    // 폼에서 입력한 데이터를 리스트에 추가
    const newItem = {
      id: Date.now(),
      date,
      run: Math.max(0, run),  
      walk: Math.max(0, walk),
      rest: Math.max(0, rest),
    };
    setDate("");
    setRun("");
    setWalk("");
    setRest("");
    setItems((prev) => [newItem, ...prev]);
  };

  // 수정 Update
  //날짜를 기준으로 해당 항목을 찾아 메달 정보를 업데이트합니다.
  //배열의 map() 메서드를 사용해 업데이트 로직을 구현합니다.
  const modifyItem = (id) => {
     setItems(id);
  }

  // Delete 배열의 filter() 메서드
  const deleteItem = (id) => {
    if(confirm("정말 삭제하시겠습니까?")) {
    setItems(items.filter((item) => item.id !== id));
  }};

  // 정렬 sort() 총거리 런닝
  const sortedItems = [...items].sort((a, b) => {
    if (sort === "total") {
      const totalA = (a.run || 0) + (a.walk || 0);
      const totalB = (b.run || 0) + (b.walk || 0);
      return totalB - totalA;
    }
    if (sort === "running") {
      return (b.run || 0) - (a.run || 0);
    }
    return 0;
  });

  return (
    <div className="app">
    <header>
      <h1>Running Tracker 🏃‍♂️</h1>
      <div>
        <span>정렬기준:</span> 
        <input type="radio" value="total" name="align" 
          checked={sort === "total"} onChange={(e) => setSort(e.target.value)}>
        </input>
        <span>총 거리</span> 
        <input type="radio" value="running"  name="align" 
          checked={sort === "running"} onChange={(e) => setSort(e.target.value)}>
        </input>
        <span>러닝</span> 
      </div>
    </header>

    <main>
      <section>
        {/* onSubmit 이벤트로 데이터 추가 */}
        <form onSubmit={handleSubmit} className="record-list">
          <div>  
            <label>날짜</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required/>
          </div>
          <div>
            <label>러닝(km)</label>
            <input type="number" min="0" value={run} onChange={(e) => setRun(e.target.value)} />
          </div>
          <div>         
            <label>워킹(km)</label>
            <input type="number" min="0" value={walk} onChange={(e) => setWalk(e.target.value)}/>
          </div>
          <div>
            <label>휴식(hr)</label>
            <input type="number" min="0" value={rest} onChange={(e) => setRest(e.target.value)}/>
          </div>
          <button type="submit">운동 기록</button>
        </form>
      </section>

      {/* map() 메서드로 화면에 반복 렌더링, 내용 없으면 안내 문구 */}
      {/* <section>
        {items.length === 0 
          ? <div>아직 기록이 없습니다. 날짜 거리를 입력해 첫 기록을 추가해보세요.</div>
          : <div>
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
            </div> 
          } 
        </section> */}

        <section>
        {sortedItems.length === 0 
          ? <div>아직 기록이 없습니다. 날짜 거리를 입력해 첫 기록을 추가해보세요.</div>
          : <div>
            <label className="record-item label">
              <div>날짜</div>
              <div>러닝(km)</div>
              <div>워킹(km)</div>
              <div>휴식(분)</div>
              <div>총합(km)</div>
              <div></div>
              <div></div>
            </label>

            {sortedItems.map((i) => (
              <Item key={i.id} item={i} onModify={modifyItem} onDelete={deleteItem} />
            ))}
          </div>
        }
      </section>

       </main>
               
        {/* 컴포넌트 분리
        - RecordForm: 입력 폼
        - RecordList: 전체 리스트
        - RecordItem: 각 항목 표시 */}
    </div>
  );
}

export default App;