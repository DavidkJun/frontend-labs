// Фото міста і кнопки під ним. Стан (чи є фото і яка ширина) живе в Content,
// сюди він приходить через props разом з обробниками кнопок.
function Image({ src, alt, link, caption, visible, width, canZoomIn, canZoomOut, onAdd, onZoomIn, onZoomOut, onRemove }) {
  return (
    <>
      <figure>
        <a href={link} target="_blank" rel="noopener">
          {visible && <img src={src} alt={alt} width={640} height={480} style={{ width }} />}
        </a>
        <figcaption>{caption}</figcaption>
      </figure>

      <div className="photo-buttons">
        <button type="button" onClick={onAdd} disabled={visible}>Додати</button>
        <button type="button" onClick={onZoomIn} disabled={!visible || !canZoomIn}>Збільшити</button>
        <button type="button" onClick={onZoomOut} disabled={!visible || !canZoomOut}>Зменшити</button>
        <button type="button" onClick={onRemove} disabled={!visible}>Видалити</button>
      </div>
    </>
  )
}

export default Image
