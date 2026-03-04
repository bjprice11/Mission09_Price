
import './App.css'
import CollegeBasketballTeams from './CollegeBasketballTeams.json'

interface Teams {
  SchoolName: string;
  Mascot: string;
  City: string;
  State: string;
}

function Header() {
  return (
    <header>
      <h1>College Basketball Teams</h1>
    </header>
  )
}

function TeamCard({SchoolName, Mascot, City, State}: Teams) {
  return (
    <>
      <h2>Team Name: {SchoolName}</h2>
      <p>Mascot: {Mascot}</p>
      <p>City: {City}</p>
      <p>State: {State}</p>
    </>
  )
}

function TeamList(){
  const teams = CollegeBasketballTeams.teams;
  return (
    <>
    {
      teams.map((singleTeam) => (
        <TeamCard SchoolName={singleTeam.school} Mascot={singleTeam.name} City={singleTeam.city} State={singleTeam.state} />
      ))
    }
    </>
    )
}

function App() {

  return (
    <>
      <Header />
      <TeamList/>
    </>
  )
}

export default App
