import Hero from '../components/Hero/Hero'

export default function Home() {
  return (
    <div>
      <Hero
        title="Be Part of the Negev Tech Community"
        subtitle="Join the Negev talent network and get first access to senior opportunities and exclusive talks."
        buttonLabel="Join Now"
        buttonLink="/register"
      />
      <div className="container" style={{marginTop:24}}>
        <div className="card">
          <h2>About</h2>
          <p>We map, connect and empower senior software professionals across the Negev — from Kiryat Gat to Eilat.</p>
        </div>
      </div>
    </div>
  )
}
