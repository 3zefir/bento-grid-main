import './App.css';
import {Cards} from "../assets/components/cards/CardsData.ts";


const {Media, Manage, Posting, Schedule, Followers, Audience, Quicker, Ai} = Cards


function App() {


  return (
    <>

        <section className="main">

            <Media delay={1500} origin={'top'}/>
            <Manage delay={250} origin={'top'}/>
            <Posting delay={0} origin={'right'}/>
            <Schedule delay={1250} origin={'right'}/>
            <Followers delay={1000} origin={'bottom'}/>
            <Audience delay={750} origin={'bottom'}/>
            <Quicker delay={1750} origin={'top'}/>
            <Ai delay={500} origin={'left'}/>

        </section>

    </>
  )
}

export default App