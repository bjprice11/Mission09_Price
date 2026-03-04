
import './App.css'
import CollegeBasketballTeams from './CollegeBasketballTeams.json'

/* Interface so the data is consistent */
interface Teams {
  SchoolName: string;
  Mascot: string;
  City: string;
  State: string;
}

/* Header component */
function Header() {
  return (
    <header>
      <h1>College Basketball Teams</h1>
    </header>
  )
}

/* TeamCard component - inherit the interface */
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

/* TeamList component - display the list of teams */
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

/* App component - display the header and the list of teams */
function App() {

  return (
    <>
      <Header />
      <TeamList/>
    </>
  )
}

export default App
