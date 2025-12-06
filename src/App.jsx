import React from 'react';
import Cards from './components/Cards.jsx';

const App = () => {
  return (
    <div className="container">
      <h1>Карточки в React</h1>

      {/* Карточка с изображением */}
      <Cards
        imageSrc="https://avatars.mds.yandex.net/get-shedevrum/14348358/img_2f651ca9a37111efa686621d976d48fb/orig"
        imageAlt="Пример изображения"
        className="card1"
      >
        <h5 className="card-title">Card title</h5>
        <p className="card-text">
          Some quick example text to build on the card title and make up the bulk of the card's content.
        </p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </Cards>

      {/* Карточка без изображения */}
      <Cards className="card2">
        <h5 className="card-title">Special title treatment</h5>
        <p className="card-text">
          With supporting text below as a natural lead-in to additional content.
        </p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </Cards>
    </div>
  );
};

export default App;