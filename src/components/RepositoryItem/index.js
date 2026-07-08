// Write your code here
import './index.css'

const RepositoryItem = props => {
  const {details} = props
  const {name, id, issuesCount, forksCount, starsCount, avatarUrl} = details

  return (
    <li className="repository-item-container">
      <img src={avatarUrl} alt={name} className="repository-item-main-image" />
      <h1 className="repository-name">{name}</h1>
      <div className="count-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
          alt="stars"
          className="count-image"
        />
        <p className="count-text">{starsCount}</p>
      </div>
      <div className="count-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
          alt="forks"
          className="count-image"
        />
        <p className="count-text">{forksCount}</p>
      </div>
      <div className="count-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
          alt="open issues"
          className="count-image"
        />
        <p className="count-text">{issuesCount}</p>
      </div>
    </li>
  )
}

export default RepositoryItem
