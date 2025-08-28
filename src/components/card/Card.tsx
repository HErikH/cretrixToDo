import pineapple from "../../assets/images/pineapples.jpg";
import girl from "../../assets/images/girl.jpg";
import "./style.scss";

function Card() {
  return (
    <div className="card">
      <div className="card__img-wrapper">
        <img className="card__img-pineapple" src={pineapple} alt="pineapples" />
        <img className="card__img-girl" src={girl} alt="girl" />
      </div>
      <div className="card__info-wrapper">
        <p className="card__title">
          Everything about pineapples and. other topical fruits
        </p>
        <p className="card__creator">By: Nana McDougall</p>
        <div className="card__progress-wrapper">
          <div className="card__progress-percentage-wrapper">
            Progress: <span className="card__progress-percentage">64%</span>
          </div>

          <div className="card__progress-border">
            <div className="card__progress"></div>
          </div>
        </div>
        <div className="card__tools"></div>
      </div>
    </div>
  );
}

export default Card;
