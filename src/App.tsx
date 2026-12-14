import '@fontsource/silkscreen/400.css'
import '@fontsource/silkscreen/700.css'
import './assets/scss/App.scss'
import Room from './features/room/Room'
import RotateHint from './shared/components/RotateHint'

function App() {

  return (
    <main>
      <h1 className="visually-hidden">Mitt lilla pixelliv</h1>
      <p className="visually-hidden">
        Ta hand om ditt husdjur i rummet. Använd Tab för att välja saker och Enter för att använda dem.
        Piltangenterna flyttar husdjuret: vänster och höger går, upp och ner hoppar.
      </p>
      <RotateHint />
      <Room />
    </main>
  )
}

export default App
