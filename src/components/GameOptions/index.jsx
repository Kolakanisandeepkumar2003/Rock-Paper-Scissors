import './index.css'

const GameOptions = ({optionDetails, onClickSetUserChoice}) => {
  const {id, image} = optionDetails

  return (
    <li className="option-list-item">
      <button
        type="button"
        className="game-option-button"
        onClick={() => onClickSetUserChoice(id)}
        data-testid={`${id.toLowerCase()}Button`}
      >
        <img
          src={image}
          alt={id}
          className="option-image"
        />
      </button>
    </li>
  )
}

export default GameOptions