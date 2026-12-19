import React from 'react'
import Image from './Image.jsx'
import kyivPhoto from '../assets/kyiv.jpg'

const START_WIDTH = 640
const STEP = 80
const MIN_WIDTH = 160
const MAX_WIDTH = 760

class Content extends React.Component {
  constructor(props) {
    super(props)
    this.state = { photoVisible: true, photoWidth: START_WIDTH }
  }

  addPhoto = () => {
    this.setState({ photoVisible: true, photoWidth: START_WIDTH })
  }

  removePhoto = () => {
    this.setState({ photoVisible: false })
  }

  zoom = (delta) => {
    this.setState(({ photoWidth }) => ({
      photoWidth: Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, photoWidth + delta)),
    }))
  }

  render() {
    const { about } = this.props
    const { photoVisible, photoWidth } = this.state

    return (
      <main>
        <p>Народилася {about.birth}.</p>
        <p>Освіта: {about.education}</p>

        <p>Мої хобі:</p>
        <ul>
          {about.hobbies.map((hobby) => <li key={hobby}>{hobby}</li>)}
        </ul>

        <p>Улюблені книги:</p>
        <ol>
          {about.books.map((book) => <li key={book}>{book}</li>)}
        </ol>

        <p>{about.city}</p>

        <Image
          src={kyivPhoto}
          alt="Київ: Володимирський собор і дахи центру міста"
          link="https://kyivcity.gov.ua/"
          caption="Київ, Володимирський собор. Фото авторки. Клік по фото відкриває офіційний портал Києва."
          visible={photoVisible}
          width={photoWidth}
          canZoomIn={photoWidth < MAX_WIDTH}
          canZoomOut={photoWidth > MIN_WIDTH}
          onAdd={this.addPhoto}
          onZoomIn={() => this.zoom(STEP)}
          onZoomOut={() => this.zoom(-STEP)}
          onRemove={this.removePhoto}
        />
      </main>
    )
  }
}

export default Content
