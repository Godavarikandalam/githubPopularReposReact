// Write your code here
import './index.css'

const LanguageFilterItem = props => {
  const {details, isActive, clickTab} = props
  const {id, language} = details
  const onClickTab = () => {
    clickTab(id)
  }
  const mainActiveTab = isActive ? 'active-tab' : 'tab'

  return (
    <li>
      <button className={mainActiveTab} type="button" onClick={onClickTab}>
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
