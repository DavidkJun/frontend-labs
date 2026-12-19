import { useState } from 'react'

const SCHEME_A = { backgroundColor: '#1f3fd1', color: '#ffffff' }
const SCHEME_B = { backgroundColor: '#2fd34a', color: '#111111' }

// Як у ЛР4: клік по 1-му елементу (<h1>) і по наступному (<h2> з ПІБ) змінює колір фону і тексту,
// кожен наступний клік перемикає два набори кольорів. Замість пошуку елементів у DOM
// React зберігає номер кліку у стані й сам перемальовує заголовок.
function Header({ name }) {
  const [titleClicks, setTitleClicks] = useState(0)
  const [nameClicks, setNameClicks] = useState(0)

  const titleStyle = titleClicks === 0 ? undefined : titleClicks % 2 === 1 ? SCHEME_A : SCHEME_B
  const nameStyle = nameClicks === 0 ? undefined : nameClicks % 2 === 1 ? SCHEME_B : SCHEME_A

  return (
    <header>
      <h1 className="clickable" style={titleStyle} onClick={() => setTitleClicks(titleClicks + 1)}>
        Про мене
      </h1>
      <h2 className="clickable" style={nameStyle} onClick={() => setNameClicks(nameClicks + 1)}>
        {name}
      </h2>
    </header>
  )
}

export default Header
