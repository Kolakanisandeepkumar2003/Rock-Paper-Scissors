
import {useState} from 'react'
import {RiCloseLine} from 'react-icons/ri'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import GameOptions from '../GameOptions' 

import './index.css'

const gameStatusConstants = {
  inProgress: 'IN_PROGRESS',
  win: 'WIN',
  lost: 'LOST',
  draw: 'DRAW',
}

const RockPaperScissors = props => {
  const {choicesList} = props

  const [score, setScore] = useState(0)
  const [gameStatus, setGameStatus] = useState(
    gameStatusConstants.inProgress,
  )
  const [userChoice, setUserChoice] = useState('')
  const [computerChoice, setComputerChoice] = useState('')  

  const getComputerChoice = () => {
    const randomIndex = Math.floor(Math.random() * choicesList.length)
    return choicesList[randomIndex].id
  }

  const evaluateGame = (user, computer) => {
    if (user === computer) {
      setGameStatus(gameStatusConstants.draw)
    } else if (
      (user === 'ROCK' && computer === 'SCISSORS') ||
      (user === 'PAPER' && computer === 'ROCK') ||
      (user === 'SCISSORS' && computer === 'PAPER')
    ) {
      setGameStatus(gameStatusConstants.win)
      setScore(prev => prev + 1)
    } else {
      setGameStatus(gameStatusConstants.lost)
      setScore(prev => prev - 1)
    }
  }

  const onClickSetUserChoice = id => {
    const computerChoice = getComputerChoice()

    setUserChoice(id)
    setComputerChoice(computerChoice)

    evaluateGame(id, computerChoice)
  }

  const onClickGoToGameView = () => {
    setGameStatus(gameStatusConstants.inProgress)
  }

  const renderGameInProgressView = () => (
    <ul className="game-options-list">
      {choicesList.map(eachOption => (
        <GameOptions
          key={eachOption.id}
          optionDetails={eachOption}
          onClickSetUserChoice={onClickSetUserChoice}
        />
      ))}
    </ul>
  )

  const renderResultView = result => {
    const userChoiceObject = choicesList.find(
      each => each.id === userChoice,
    )

    const gameChoiceObject = choicesList.find(
      each => each.id === computerChoice,
    )

    return (
      <div className="game-result-view-container">
        <div className="selected-options-container">
          <div className="game-user-option-container">
            <p className="game-participant-text">YOU</p>

            <img
              src={userChoiceObject.image}
              alt="your choice"
              className="game-participant-choice-image"
            />
          </div>

          <div className="game-user-option-container">
            <p className="game-participant-text">OTHER</p>

            <img
              src={gameChoiceObject.image}
              alt="opponent choice"
              className="game-participant-choice-image"
            />
          </div>
        </div>

        <p className="result-text">{result}</p>

        <button
          type="button"
          className="play-again-button"
          onClick={onClickGoToGameView}
        >
          PLAY AGAIN
        </button>
      </div>
    )
  }

  const renderGameView = () => {
    switch (gameStatus) {
      case gameStatusConstants.inProgress:
        return renderGameInProgressView()

      case gameStatusConstants.win:
        return renderResultView('YOU WON')

      case gameStatusConstants.lost:
        return renderResultView('YOU LOSE')

      case gameStatusConstants.draw:
        return renderResultView('IT IS DRAW')

      default:
        return null
    }
  }

  return (
    <div className="app-container">
      <div className="result-container">
        <div className="options-container">
          <p className="option">
            ROCK
            <br />
            PAPER
            <br />  
            SCISSORS
          </p>
        </div>

        <div className="score-container">
          <p className="score-phrase">Score</p>
          <p className="score-number">{score}</p>
        </div>
      </div>

      <div className="game-view-container">{renderGameView()}</div>

      <div className="popup-container">
        <Popup
          modal
          trigger={
            <button
              type="button"
              className="trigger-button"
            >
              Rules
            </button>
          }
        >
          {close => (
            <div className="popup-body">
              <img
                src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                alt="rules"
                className="popup-image"
              />

              <button
                type="button"
                className="close-button"
                onClick={close}
              >
                <RiCloseLine size={28} />
              </button>
            </div>
          )}
        </Popup>
      </div>
    </div>
  )
}

export default RockPaperScissors