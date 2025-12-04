import './App.css'
import { useEffect, useState,useRef } from 'react'
function App() {
  const [socket,setSocket]=useState()
  const inputRef=useRef()
  function sendMessage(){
    if(!socket){
      return
    }
    const message=inputRef.current.value;
    socket.send(message)
  }
  useEffect(()=>{
    // creating a new websocket connection(socket) on frontend
    const ws=new WebSocket("ws://localhost:8080");

    setSocket(ws);//to make ws usable in senMessage fn
    ws.onmessage=(e)=>{
      alert(e.data);
    }
  },[])

  return (
    <>
     <div>
      <input type="text" placeholder='Message...' ref={inputRef}></input>
      <button onClick={sendMessage}>Send</button>
     </div>
    </>
  )
}

export default App

//  When you open the page → component mounts → useEffect([]) runs.
// When you leave the page → component unmounts.
// When you come back → it mounts again → useEffect([]) runs again.
// Initial render=First time your component appears on screen.
// Re-render=When state or props change, React updates the UI again.
// if we put the connection logic without use effect then it is called on every render 
{/*
  function App(){
  return( <Header />
      <CountButton count={count} setCount={setCount} />
      <Footer /> )
  }
  */}
//       If count updates:
// App re-renders
// CountButton re-renders (because it uses count)
// Header and Footer do NOT re-render (because they don’t use count)
// if we put a fn(connection) above return () without useEffect, then it will run on every render
//but if we put in useEffect with empty dependency then it runs only when the whole page mounts
    
