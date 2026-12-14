import "../assets/scss/HelpPanel.scss"

type Key = {
  symbol: string
  name?: string
}

type Row = {
  keys: Key[]
  text: string
}

const ROWS: Row[] = [
  { keys: [{ symbol: "Tab" }], text: "Välj nästa sak i rummet" },
  { keys: [{ symbol: "Shift" }, { symbol: "Tab" }], text: "Välj förra saken" },
  { keys: [{ symbol: "Enter" }], text: "Använd det du valt" },
  { keys: [{ symbol: "←", name: "Vänsterpil" }, { symbol: "→", name: "Högerpil" }], text: "Gå med husdjuret" },
  { keys: [{ symbol: "↑", name: "Uppåtpil" }, { symbol: "↓", name: "Nedåtpil" }], text: "Hoppa" },
  { keys: [{ symbol: "Esc" }], text: "Stäng rutor" },
]

const HelpPanel = () => (
  <div className="help-panel">
    <h2 className="help-panel__title">Så spelar du</h2>
    <div className="help-panel__content" tabIndex={-1} data-autofocus>
      <dl className="help-panel__list">
        {ROWS.map(({ keys, text }) => (
          <div key={text} className="help-panel__row">
            <dt className="help-panel__keys">
              {keys.map(({ symbol, name }) => (
                <kbd key={symbol} className="help-panel__key">
                  {name ? (
                    <>
                      <span aria-hidden="true">{symbol}</span>
                      <span className="visually-hidden">{name}</span>
                    </>
                  ) : (
                    symbol
                  )}
                </kbd>
              ))}
            </dt>
            <dd className="help-panel__text">
              {text}
              <span className="visually-hidden">.</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="help-panel__note">Du kan också klicka på saker och dra husdjuret med musen eller fingret.</p>
    </div>
  </div>
)

export default HelpPanel
