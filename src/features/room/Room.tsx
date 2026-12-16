import type { MouseEvent } from "react"
import { SCENE_HEIGHT, SCENE_WIDTH } from "./utils/scene"
import background from "./assets/images/background-640.png"
import lampOn from "./assets/images/lamp-on.png"
import lampOff from "./assets/images/lamp-off.png"
import alvaPainting from "./assets/images/alva-painting.png"
import sofa from "./assets/images/sofa.png"
import doorFrame from "./assets/images/door-frame.png"
import doorClosed from "./assets/images/door-closed.png"
import doorOpenImg from "./assets/images/door-open.png"
import onlineLampOn from "./assets/images/online-lamp-on.png"
import onlineLampOff from "./assets/images/online-lamp-off.png"
import switchOn from "./assets/images/switch-on.png"
import switchOff from "./assets/images/switch-off.png"
import desk from "./assets/images/desk.png"
import computerTower from "./assets/images/computer-tower.png"
import computerOnImg from "./assets/images/computer-on.png"
import computerOff from "./assets/images/computer-off.png"
import butterflyChair from "./assets/images/butterfly-chair.png"
import flowerRug from "./assets/images/flower-rug.png"
import deskRug from "./assets/images/desk-rug.png"
import coffeeTable from "./assets/images/coffee-table.png"
import coffeeBook from "./assets/images/coffee-book.png"
import sideTable from "./assets/images/side-table.png"
import tableLampOn from "./assets/images/table-lamp-on.png"
import tableLampOff from "./assets/images/table-lamp-off.png"
import foodShelf from "./assets/images/food-shelf.png"
import foodPicture from "./assets/images/food-picture.png"
import umbrella from "./assets/images/umbrella.png"
import sunglasses from "./assets/images/sunglasses.png"
import wallHook from "./assets/images/wall-hook.png"
import bookShelf from "./assets/images/book-shelf.png"
import books from "./assets/images/books.png"
import lavaLampOff from "./assets/images/lava-lamp-off.png"
import lavaLampOn from "./assets/images/lava-lamp-on.png"
import vaseLilies from "./assets/images/vase-lilies.png"
import radioOff from "./assets/images/radio-off.png"
import radioOn from "./assets/images/radio-on.png"
import musicNotes from "./assets/images/music-notes.png"
import clothesRack from "./assets/images/clothes-rack.png"
import mirror from "./assets/images/mirror.png"
import boots from "./assets/images/boots.png"
import heels from "./assets/images/heels.png"
import fishCabinet from "./assets/images/fish-cabinet.png"
import fishbowl from "./assets/images/fishbowl.png"
import fishbowlFed from "./assets/images/fishbowl-fed.png"
import discoStand from "./assets/images/disco-stand.png"
import discoBall from "./assets/images/disco-ball.png"
import motionOnIcon from "./assets/images/motion-on.png"
import motionOffIcon from "./assets/images/motion-off.png"
import helpIcon from "./assets/images/help.png"
import noteboard from "./assets/images/noteboard.png"
import plant from "./assets/images/plant.png"
import boardLightsDay from "./assets/images/board-lights-day.png"
import boardLightsNight from "./assets/images/board-lights-night.png"
import hangingPlant from "./assets/images/hanging-plant.png"
import floorLampOnImg from "./assets/images/floor-lamp-on.png"
import floorLampOff from "./assets/images/floor-lamp-off.png"
import floorLampTube from "./assets/images/floor-lamp-tube.png"
import floorLampBase from "./assets/images/floor-lamp-base.png"
import floorLampKnob from "./assets/images/floor-lamp-knob.png"
import needHunger from "../pet/assets/images/need-hunger.png"
import needWalk from "../pet/assets/images/need-walk.png"
import needSleep from "../pet/assets/images/need-sleep.png"
import FishFood from "./components/FishFood"
import RoomObject from "./components/RoomObject"
import LampGlow from "./components/LampGlow"
import SoftGlow from "./components/SoftGlow"
import DiscoLights from "./components/DiscoLights"
import DiscoBeams from "./components/DiscoBeams"
import CrossFadeObject from "./components/CrossFadeObject"
import Clock from "./components/Clock"
import RoomFrame from "./components/RoomFrame"
import BigClock from "./components/BigClock"
import PaintingZoom from "./components/PaintingZoom"
import { PAINTING_IMAGES } from "./utils/paintingImages"
import { usePetChoiceStore } from "../pet/store/petChoiceStore"
import { PET_SPRITES } from "../pet/utils/petSprites"
import { useRoomScale } from "./hooks/useRoomScale"
import { useDaytime } from "./hooks/useDaytime"
import { useSeason } from "./hooks/useSeason"
import { useBoardOnline } from "./hooks/useBoardOnline"
import { WINDOW_IMAGES } from "./utils/windowImages"
import WeatherLayer from "../weather/components/WeatherLayer"
import { useWeather } from "../weather/hooks/useWeather"
import { useRoomStore } from "./store/roomStore"
import { useUiStore, type ModalItem } from "../../shared/store/uiStore"
import { useSettingsStore } from "../../shared/store/settingsStore"
import ZoomModal from "../../shared/components/ZoomModal"
import JumpGame from "../jump-game/components/JumpGame"
import DressUpGame from "../dress-up/components/DressUpGame"
import WritingGame from "../noteboard/components/WritingGame"
import HelpPanel from "../help/components/HelpPanel"
import Mp3Player from "../mp3/components/Mp3Player"
import { useMp3Store } from "../mp3/store/mp3Store"
import Basket from "../pet/components/Basket"
import FoodCorner from "../pet/components/FoodCorner"
import NeedBar from "../pet/components/NeedBar"
import Pet from "../pet/components/Pet"
import PetAnnouncer from "../pet/components/PetAnnouncer"
import "./assets/scss/Room.scss"
import { useNeedsStore } from "../pet/store/needsStore"
import { useNeedsDecay } from "../pet/hooks/useNeedsDecay"
import { selectIsAway, usePetStore } from "../pet/store/petStore"
import { usePetOutsideSync } from "../pet/hooks/usePetOutsideSync"
import { usePetComingHome } from "../pet/hooks/usePetComingHome"

const FRAME_BORDER = 32
const FLOOR_LAMP_SHADE_Y = [193, 181, 169]
const FLOOR_LAMP_HEIGHT_LABELS = ["låg", "mellan", "hög"]

const Room = () => {
  const { scale, framed } = useRoomScale(SCENE_WIDTH, SCENE_HEIGHT, FRAME_BORDER)
  const isDaytime = useDaytime()
  const windows = WINDOW_IMAGES[useSeason()]
  const weather = useWeather()
  const lightsOn = useRoomStore((state) => state.lightsOn)
  const toggleLights = useRoomStore((state) => state.toggleLights)
  const motionOn = useSettingsStore((state) => state.motionOn)
  const toggleMotion = useSettingsStore((state) => state.toggleMotion)
  const doorOpen = usePetStore(selectIsAway)
  const boardOnline = useBoardOnline()
  const toggleWalk = usePetStore((state) => state.toggleWalk)
  const toggleRead = usePetStore((state) => state.toggleRead)
  const reading = usePetStore((state) => state.activity === "read")
  const bookTaken = usePetStore((state) => state.onSofa)
  const computerOn = useRoomStore((state) => state.computerOn)
  const toggleComputer = useRoomStore((state) => state.toggleComputer)
  const sideLampOn = useRoomStore((state) => state.sideLampOn)
  const toggleSideLamp = useRoomStore((state) => state.toggleSideLamp)
  const lavaOn = useRoomStore((state) => state.lavaLampOn)
  const toggleLavaLamp = useRoomStore((state) => state.toggleLavaLamp)
  const fishFed = useRoomStore((state) => state.fishFed)
  const floorLampOn = useRoomStore((state) => state.floorLampOn)
  const toggleFloorLamp = useRoomStore((state) => state.toggleFloorLamp)
  const floorLampLevel = useRoomStore((state) => state.floorLampLevel)
  const adjustFloorLamp = useRoomStore((state) => state.adjustFloorLamp)
  const partyOn = useRoomStore((state) => state.partyOn)
  const toggleParty = useRoomStore((state) => state.toggleParty)
  const floorLampShadeY = FLOOR_LAMP_SHADE_Y[floorLampLevel]
  const openItem = useUiStore((state) => state.openItem)
  const originRect = useUiStore((state) => state.originRect)
  const openModal = useUiStore((state) => state.openModal)
  const closeModal = useUiStore((state) => state.closeModal)

  const openFrom = (item: ModalItem) => (event: MouseEvent<HTMLButtonElement>) =>
    openModal(item, event.currentTarget.getBoundingClientRect())

  const openGame = (event: MouseEvent<HTMLButtonElement>) => {
    if (!computerOn) toggleComputer()
    openFrom("game")(event)
  }
  const isPlaying = useMp3Store((state) => state.isPlaying)
  const petType = usePetChoiceStore((state) => state.petType)
  const painting = PAINTING_IMAGES[petType]
  const pet = PET_SPRITES[petType].definite
  const hunger = useNeedsStore((state) => state.hunger)
  const walk = useNeedsStore((state) => state.walk)
  const sleep = useNeedsStore((state) => state.sleep)
  useNeedsDecay()
  usePetOutsideSync()
  usePetComingHome()

  return (
    <RoomFrame scale={scale} framed={framed} still={!motionOn}>
      <div
        className={motionOn ? "room" : "room room--still"}
        onDragStart={(event) => event.preventDefault()}
      >
          <img src={background} alt="Ett rosa rum i pixelgrafik" className="room-bg" />
          <NeedBar label="Hunger" value={hunger} x={20} y={20} color="pink" icon={needHunger}/>
          <NeedBar label="Promenad" value={walk} x={20} y={34} color="mint" icon={needWalk}/>
          <NeedBar label="Sömn" value={sleep} x={20} y={48} color="lilac" icon={needSleep} />
          <RoomObject
            src={motionOn ? motionOnIcon : motionOffIcon}
            alt="Trollstav, rörelser i rummet"
            x={126}
            y={34}
            width={12}
            onClick={toggleMotion}
            pressed={motionOn}
            depth={1001}
          />
          <RoomObject
            src={helpIcon}
            alt="Hjälp, så spelar du"
            x={142}
            y={34}
            width={12}
            onClick={openFrom("help")}
            depth={1001}
          />
          <RoomObject src={floorLampTube} alt="" x={32} y={floorLampShadeY + 15} width={2} />
          <RoomObject src={floorLampBase} alt="Golvlampa med teleskopstång" x={22} y={224} width={22} />
          <RoomObject
            src={floorLampOn ? floorLampOnImg : floorLampOff}
            alt="Golvlampans skärm, tänd och släck"
            x={18}
            y={floorLampShadeY}
            width={30}
            onClick={toggleFloorLamp}
            pressed={floorLampOn}
          />
          <RoomObject
            src={floorLampKnob}
            alt={`Vred på golvlampan, ändra höjd. Nu: ${FLOOR_LAMP_HEIGHT_LABELS[floorLampLevel]}`}
            x={29}
            y={220}
            width={10}
            onClick={adjustFloorLamp}
            className="floor-lamp-knob"
          />
          <CrossFadeObject
            src={windows.left.day}
            fadeSrc={windows.left.night}
            faded={!isDaytime}
            alt={isDaytime ? "Fönster med moln" : "Fönster med stjärnhimmel"}
            x={261}
            y={108}
            width={98}
          />
          <WeatherLayer weather={weather} isDaytime={isDaytime} windowX={261} windowY={108} />
          <CrossFadeObject
            src={windows.right.day}
            fadeSrc={windows.right.night}
            faded={!isDaytime}
            alt={isDaytime ? "Fönster med sol" : "Fönster med stjärnhimmel"}
            x={440}
            y={108}
            width={98}
          />
          <WeatherLayer weather={weather} isDaytime={isDaytime} windowX={440} windowY={108} />
          <RoomObject src={alvaPainting} alt="Alvas målning av en stor blomma" x={122} y={148} width={61} />
          <RoomObject src={bookShelf} alt="" x={64} y={121} width={48} />
          <RoomObject src={books} alt="Fem böcker i pastellfärger" x={82} y={106} width={25} />
          <RoomObject
            src={lavaOn ? lavaLampOn : lavaLampOff}
            alt="Rosa lavalampa, tänd och släck"
            x={69}
            y={96}
            width={13}
            onClick={toggleLavaLamp}
            pressed={lavaOn}
            frames={lavaOn ? 12 : undefined}
            duration={3000}
          />
          <RoomObject src={bookShelf} alt="" x={64} y={148} width={48} />
          <RoomObject
            src={isPlaying ? radioOn : radioOff}
            alt="Mintgrön radio, öppna mp3-spelaren"
            x={71}
            y={131}
            width={36}
            onClick={openFrom("mp3")}
            pressed={isPlaying}
          />
          {isPlaying && (
            <RoomObject
              src={musicNotes}
              alt="Musiknoter som svävar upp från radion"
              x={74}
              y={91}
              width={30}
              frames={12}
              duration={2600}
              className="music-notes"
            />
          )}
          <RoomObject
            src={painting.small}
            alt={`${painting.alt}, förstora och byt djur`}
            x={66}
            y={160}
            width={43}
            onClick={openFrom("painting")}
          />
          <RoomObject src={flowerRug} alt="Lila matta formad som en blomma" x={55} y={270} width={122} />
          <RoomObject
            src={sofa}
            alt={reading ? "Ljusblå soffa, sluta läsa" : "Ljusblå soffa, sätt dig och läs en bok"}
            x={52}
            y={220}
            width={125}
            onClick={toggleRead}
            pressed={reading}
          />
          <RoomObject
            src={clothesRack}
            alt="Klädstång med kläder, spela klä-på-spelet"
            x={195}
            y={170}
            width={60}
            onClick={openFrom("dressup")}
            className="dressup-trigger dressup-trigger--rack"
          />
          <RoomObject
            src={mirror}
            alt="Liten oval spegel med rosa ram, spela klä-på-spelet"
            x={210}
            y={124}
            width={30}
            onClick={openFrom("dressup")}
            className="dressup-trigger"
            tabIndex={-1}
          />
          <RoomObject src={sideTable} alt="Runt vitt sidobord med tre fack" x={184} y={234} width={24} />
          <RoomObject
            src={sideLampOn ? tableLampOn : tableLampOff}
            alt="Rosa bordslampa, tänd och släck"
            x={186}
            y={218}
            width={18}
            onClick={toggleSideLamp}
            pressed={sideLampOn}
          />
          <Basket />
          <FishFood />
          <Clock
            x={383}
            y={112}
            onClick={openFrom("clock")}
          />
          <RoomObject src={foodPicture} alt="Tavla med tallrik och bestick" x={547} y={131} width={27} />
          <RoomObject src={foodShelf} alt="" x={542} y={180} width={36} />
          <RoomObject src={wallHook} alt="" x={550} y={200} width={4} />
          <RoomObject src={wallHook} alt="" x={560} y={200} width={4} />
          <RoomObject src={umbrella} alt="Ihopfällt paraply på en krok" x={569} y={200} width={12} />
          <RoomObject src={hangingPlant} alt="Hängväxt i rosa kruka" x={260} y={110} width={26} />
          <LampGlow cx={190} cy={84} on={lightsOn} />
          <LampGlow cx={410} cy={84} on={lightsOn} />
          <RoomObject
            src={lightsOn ? lampOn : lampOff}
            alt="Taklampa, tänd och släck"
            x={175}
            y={10}
            width={30}
            onClick={toggleLights}
            pressed={lightsOn}
            tabIndex={-1}
          />
          <RoomObject
            src={lightsOn ? lampOn : lampOff}
            alt="Taklampa, tänd och släck"
            x={395}
            y={10}
            width={30}
            onClick={toggleLights}
            pressed={lightsOn}
            tabIndex={-1}
          />
          <RoomObject src={deskRug} alt="Mintgrön rektangulär matta med fransar" x={284} y={291} width={228} />
          <RoomObject src={coffeeTable} alt="Rosa soffbord med rundade inrullade kortsidor" x={77} y={268} width={78} />
          {!bookTaken && (
            <RoomObject
              src={coffeeBook}
              alt="Rosa bok på soffbordet, sätt dig och läs"
              x={126}
              y={266}
              width={16}
              onClick={toggleRead}
              tabIndex={-1}
            />
          )}
          <RoomObject src={boots} alt="Svarta stövlar med pälskant" x={211} y={235} width={23} />
          <RoomObject src={heels} alt="Rosa klackskor" x={235} y={246} width={18} />
          <RoomObject src={fishCabinet} alt="Rosa plastskåp med två dörrar" x={276} y={228} width={48} />
          <RoomObject
            key={fishFed ? "fishbowl-fed" : "fishbowl"}
            src={fishFed ? fishbowlFed : fishbowl}
            alt={fishFed ? "Fiskskål där guldfiskarna får mat" : "Fiskskål med två guldfiskar"}
            x={285}
            y={205}
            width={30}
            frames={fishFed ? 48 : 24}
            duration={fishFed ? 6000 : 3000}
          />
          <RoomObject src={desk} alt="Vitt skrivbord med lådor" x={353} y={228} width={96} />
          <RoomObject
            src={computerOn ? computerOnImg : computerOff}
            alt="Rosa dator, spela hoppspelet"
            x={361}
            y={199}
            width={41}
            onClick={openGame}
          />
          <RoomObject
            src={computerTower}
            alt="Datorlåda, sätt på och stäng av"
            x={404}
            y={241}
            width={15}
            onClick={toggleComputer}
            pressed={computerOn}
          />
          <RoomObject
            src={noteboard}
            alt="Anslagstavla i kork, öva på att skriva ord"
            x={371}
            y={154}
            width={59}
            onClick={openFrom("board")}
          />
          <CrossFadeObject
            src={boardLightsDay}
            fadeSrc={boardLightsNight}
            faded={!lightsOn}
            alt="Liten ljusslinga över anslagstavlan"
            x={368}
            y={151}
            width={65}
          />
          <RoomObject src={vaseLilies} alt="Glasvas med rosa liljor" x={405} y={186} width={32} />
          <RoomObject
            src={discoStand}
            alt="Liten discokula på fönsterbrädan, starta fest"
            x={470}
            y={178}
            width={16}
            onClick={toggleParty}
            pressed={partyOn}
          />
          <RoomObject src={sunglasses} alt="Hjärtformade solglasögon på fönsterbrädan" x={489} y={197} width={16} />
          <RoomObject src={plant} alt="Grön växt i rosa kruka" x={486} y={208} width={48} />
          <RoomObject src={butterflyChair} alt="Rosa fjärilsstol" x={358} y={225} width={36} depth={283} />
          <FoodCorner />
          <RoomObject
            src={lightsOn ? switchOn : switchOff}
            alt="Lampknapp för taklamporna"
            x={587}
            y={192}
            width={9}
            onClick={toggleLights}
            pressed={lightsOn}
            className="light-switch"
          />
          <RoomObject src={doorFrame} alt="" x={607} y={147} width={33} />
          <RoomObject
            src={doorOpen ? doorOpenImg : doorClosed}
            alt={doorOpen ? `Dörr, kalla hem ${pet}` : `Dörr, gå ut på promenad med ${pet}`}
            x={611}
            y={153}
            width={25}
            onClick={toggleWalk}
            pressed={doorOpen}
          />
          <RoomObject
            src={boardOnline ? onlineLampOn : onlineLampOff}
            alt={boardOnline ? "Grön lampa, LilyGo är online" : "Släckt lampa, LilyGo är offline"}
            x={613}
            y={140}
            width={11}
          />
          <Pet />
          <PetAnnouncer />
          <div className={lightsOn ? "room-night" : "room-night room-night--on"} />
          <DiscoBeams on={partyOn} cx={300} cy={51} />
          <RoomObject
            src={discoBall}
            alt="Discokula i taket"
            x={278}
            y={-98}
            width={44}
            frames={12}
            duration={1500}
            className={partyOn ? "disco-ball disco-ball--down" : "disco-ball"}
          />
          <DiscoLights on={partyOn} />
          <LampGlow cx={195} cy={228} on={sideLampOn} />
          <LampGlow cx={33} cy={floorLampShadeY + 14} on={floorLampOn} />
          <SoftGlow cx={75} cy={104} on={lavaOn && !lightsOn} width={56} height={56} color="lilac" />
          <SoftGlow cx={300} cy={218} on={!lightsOn} width={56} height={48} />
          <SoftGlow cx={381} cy={211} on={computerOn && !lightsOn} />
          <SoftGlow cx={89} cy={139} on={isPlaying && !lightsOn} width={56} height={40} />
          <SoftGlow cx={616} cy={144} on={boardOnline} width={28} height={24} color="green" />
          <ZoomModal open={openItem === "painting"} origin={originRect} label="Tavlan förstorad" onClose={closeModal}>
            <PaintingZoom />
          </ZoomModal>
          <ZoomModal open={openItem === "clock"} origin={originRect} label="Klockan förstorad" onClose={closeModal}>
            <BigClock />
          </ZoomModal>
          <ZoomModal open={openItem === "mp3"} origin={originRect} label="Mp3-spelaren" onClose={closeModal}>
            <Mp3Player />
          </ZoomModal>
          <ZoomModal open={openItem === "game"} origin={originRect} label="Hoppspelet" onClose={closeModal}>
            <JumpGame />
          </ZoomModal>
          <ZoomModal open={openItem === "dressup"} origin={originRect} label="Klä-på-spelet" onClose={closeModal}>
            <DressUpGame />
          </ZoomModal>
          <ZoomModal open={openItem === "board"} origin={originRect} label="Skrivtavlan" onClose={closeModal}>
            <WritingGame />
          </ZoomModal>
          <ZoomModal open={openItem === "help"} origin={originRect} label="Så spelar du" onClose={closeModal}>
            <HelpPanel />
          </ZoomModal>
      </div>
    </RoomFrame>
  )
}

export default Room
