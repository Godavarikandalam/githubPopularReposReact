import {Component} from 'react'
import Loader from 'react-loader-spinner'
import './index.css'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

const apiResponseStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

// Write your code here
class GithubPopularRepos extends Component {
  state = {
    activeTab: languageFiltersData[0].id,
    popularData: [],
    responseStatus: apiResponseStatus.initial,
  }

  componentDidMount() {
    this.getPopularData()
  }

  getPopularData = async () => {
    this.setState({responseStatus: apiResponseStatus.loading})
    const {activeTab} = this.state
    const url = `https://apis.ccbp.in/popular-repos?language=${activeTab}`
    const response = await fetch(url)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.popular_repos.map(eachItem => ({
        name: eachItem.name,
        id: eachItem.id,
        issuesCount: eachItem.issues_count,
        forksCount: eachItem.forks_count,
        starsCount: eachItem.stars_count,
        avatarUrl: eachItem.avatar_url,
      }))
      this.setState({
        popularData: updatedData,
        responseStatus: apiResponseStatus.success,
      })
    } else if (response.status === 401) {
      this.setState({responseStatus: apiResponseStatus.failure})
    }
  }

  loadingSection = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
    </div>
  )

  successSection = () => {
    const {popularData} = this.state
    return (
      <ul className="repository-list">
        {popularData.map(eachItem => (
          <RepositoryItem details={eachItem} key={eachItem.id} />
        ))}
      </ul>
    )
  }

  failureSection = () => (
    <div className="failure-section">
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="failure-text">Something Went Wrong</h1>
    </div>
  )

  clickTab = id => {
    const {activeTab} = this.state
    this.setState({activeTab: id}, this.getPopularData)
  }

  renderContainer = () => {
    const {responseStatus} = this.state
    switch (responseStatus) {
      case apiResponseStatus.loading:
        return this.loadingSection()
      case apiResponseStatus.success:
        return this.successSection()
      case apiResponseStatus.failure:
        return this.failureSection()
      default:
        return null
    }
  }

  render() {
    const {activeTab, responseStatus} = this.state
    return (
      <div className="popular-container">
        <h1 className="heading">Popular</h1>
        <ul className="language-filter-container">
          {languageFiltersData.map(eachItem => (
            <LanguageFilterItem
              details={eachItem}
              key={eachItem.id}
              isActive={activeTab === eachItem.id}
              clickTab={this.clickTab}
            />
          ))}
        </ul>
        {this.renderContainer()}
      </div>
    )
  }
}

export default GithubPopularRepos
