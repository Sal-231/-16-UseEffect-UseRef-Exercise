import { useEffect, useState, useRef } from 'react'
import { DrawButton, ShuffleButton, TimedDraw } from './buttons'
import Card from './Card'
import './App.css'
import axios from 'axios';

function App() {
  const baseAPI = "https://deckofcardsapi.com/api/deck";

  const [deck, setDeck] = useState(null)
  const [cards, setCards] = useState([]);
  const [disable, setDisable] = useState(false);
  
  //Calls & saves API data into useState once
  useEffect(() => {
    async function fetchData(){
      const d = await axios.get(`${baseAPI}/new/shuffle/?deck_count=1`);
      setDeck(d.data);
    }
    fetchData();
  },[])

  async function draw(){
    if (!deck) return;  //Checks if initial API call was successful
    try{
      const response  = await axios.get(`${baseAPI}/${deck.deck_id}/draw/?count=1`);
      //Alerts the user when deck is empty
      if (response.data.cards.length === 0) throw new Error("No cards remaining!!");
      //Adds response data to array
      setCards(prevCards => [...prevCards, ...response.data.cards]);
    } catch(e) {
      alert(e);

      //Cancel timed draw
      clearInterval(timeRef.current)
      timeRef.current = null
      setDrawing(false)
    }
  }

  const [drawing, setDrawing] = useState(false);
  const timeRef = useRef(null)
  function timedDraw(){
    if (drawing){
      clearInterval(timeRef.current)
      timeRef.current = null
      setDrawing(false)
      return;
    }
    timeRef.current = setInterval(() => {
      draw();
    }, 1000)

    setDrawing(true);
  }

  //Cleans up once timeDraw is unmounted
  useEffect(() => {
    return () => {
      if (timeRef.current){
        clearInterval(timeRef.current);
      }
    }
  },[])


  async function shuffle(){
    if (!deck) return;  //Checks if initial API call was successful
    setDisable(true);
    try{
      const response = await axios.get(`${baseAPI}/${deck.deck_id}/shuffle/`);
      //Resets cards array
      setCards([]);
    } catch(e) {
      console.log(e);
    } finally {
      setDisable(false);
    }
  }

  return (
    <div>
      <h1>Card Game</h1>

      <DrawButton draw={draw}></DrawButton>
      <TimedDraw timedDraw={timedDraw} drawing={drawing}></TimedDraw>
      <ShuffleButton shuffle={shuffle} disabled={disable}></ShuffleButton>

      <div>
        {cards.map((c)=>{
          return(
            <Card
            key = {c.code}
            name = {c.suit}
            img = {c.image}
          ></Card>)
        })}
      </div>
      
    </div>
  )
}

export default App