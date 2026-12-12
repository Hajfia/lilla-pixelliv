import '@fontsource/silkscreen/400.css'
import '@fontsource/silkscreen/700.css'
import './assets/scss/App.scss'
import JumpGame from './features/jump-game/components/JumpGame'
import Room from './features/room/Room'

const isGameTest = new URLSearchParams(window.location.search).get("game") === "jump"

function App() {

  return isGameTest ? <JumpGame /> : <Room />
}

export default App
