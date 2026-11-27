import { useContext, useRef, useState } from 'react';
import { MyContext } from './MyContext';

export function Context() {
  return <MyContext.Provider value={null}><p>Контекст создан в MyContext.js.</p></MyContext.Provider>;
}

function Grandson() {
  const age = useContext(MyContext);
  return <p>Возраст внука: {age / 2}</p>;
}

function Daughter() {
  const age = useContext(MyContext);
  return <div><p>Возраст: {age}</p><Grandson /></div>;
}

function Parent() {
  return <Daughter />;
}

export function UseContext() {
  return <MyContext.Provider value={42}><Parent /></MyContext.Provider>;
}

export function ContextUpdate() {
  const [age, setAge] = useState(50);
  return <MyContext.Provider value={age}><Parent /><button onClick={() => setAge(age - 2)}>Уменьшить возраст на 2</button></MyContext.Provider>;
}

export function UseRef() {
  const [text, setText] = useState('text');
  const ref = useRef('text');
  return <div>
    <p>{text}</p><button onClick={() => setText(text + '!')}>Добавить через state</button>
    <p>Значение ref при первом отображении: text</p>
    <button onClick={() => { ref.current += '!'; console.log(ref.current); }}>Добавить через ref (см. консоль)</button>
  </div>;
}

export function UseRefDom() {
  const ref = useRef(null);
  function handleClick() {
    ref.current.focus();
    ref.current.value = '';
  }
  return <div><input ref={ref} aria-label="Текст" /><button onClick={handleClick}>Очистить и сфокусировать</button></div>;
}
