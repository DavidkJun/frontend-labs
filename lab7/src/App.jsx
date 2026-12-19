import { useState } from 'react'
import Header from './components/Header.jsx'
import Content from './components/Content.jsx'
import GoodsCard from './components/GoodsCard.jsx'
import coffee from './assets/goods/coffee.svg'
import tea from './assets/goods/tea.svg'
import croissant from './assets/goods/croissant.svg'
import cake from './assets/goods/cake.svg'
import cupcake from './assets/goods/cupcake.svg'
import donut from './assets/goods/donut.svg'
import cookie from './assets/goods/cookie.svg'
import lemonade from './assets/goods/lemonade.svg'

const about = {
  name: 'Куц Анна Василівна',
  birth: '3 грудня 2007 року в місті Ковель',
  education:
    'Ліцей № 3 імені Лесі Українки, м. Ковель; з 2024 року навчаюся в КПІ ім. Ігоря Сікорського, ' +
    'факультет інформатики та обчислювальної техніки, спеціальність 121 «Інженерія програмного забезпечення», група ІМ-41.',
  hobbies: ['Бокс', 'Настільний теніс', 'Йога', 'Подорожі', 'Психологія'],
  books: [
    '«Тіло веде лік», Бессел ван дер Колк',
    '«Дофамінове покоління», Анна Лембке',
    '«Sapiens», Ювал Ной Харарі',
  ],
  city:
    'Моє улюблене місто — Київ. Я люблю тут людей, відчуття свободи й різноманіття всюди. А ще кава тут неймовірна.',
}

const goods = [
  { id: 1, name: 'Капучино', price: 75, photo: coffee },
  { id: 2, name: 'Зелений чай', price: 55, photo: tea },
  { id: 3, name: 'Круасан', price: 60, photo: croissant },
  { id: 4, name: 'Чизкейк', price: 95, photo: cake },
  { id: 5, name: 'Капкейк', price: 70, photo: cupcake },
  { id: 6, name: 'Пончик', price: 45, photo: donut },
  { id: 7, name: 'Печиво', price: 35, photo: cookie },
  { id: 8, name: 'Лимонад', price: 65, photo: lemonade },
]

function App() {
  const [tab, setTab] = useState('about')

  return (
    <>
      <nav className="tabs">
        <button type="button" className={tab === 'about' ? 'active' : ''} onClick={() => setTab('about')}>
          Завдання 1: про мене
        </button>
        <button type="button" className={tab === 'goods' ? 'active' : ''} onClick={() => setTab('goods')}>
          Завдання 2: галерея товарів
        </button>
      </nav>

      {tab === 'about' ? (
        <>
          <Header name={about.name} />
          <Content about={about} />
        </>
      ) : (
        <section>
          <h1>Кав'ярня: меню</h1>
          <div className="goods-gallery">
            {goods.map((item) => (
              <GoodsCard key={item.id} photo={item.photo} name={item.name} price={item.price} />
            ))}
          </div>
          <p className="credits">
            Іконки товарів: <a href="https://github.com/jdecked/twemoji">Twemoji</a>, ліцензія CC-BY 4.0.
          </p>
        </section>
      )}
    </>
  )
}

export default App
