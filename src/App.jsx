import './App.css'
import ServiceCard from './components/ServiceCard.jsx'
import ServiceList from './components/ServiceList.jsx'
import SearchBox from './components/SearchBox.jsx'
import BookingForm from './components/BookingForm.jsx'
import BookingList from './components/BookingList.jsx'
import { services } from './data/services.js'

// TODO (task 6): the address of your bookings API comes from an env variable.
// Copy .env.example to .env.local, then use this to load and save bookings.
// It is undefined when not set, so keep the app working without it.
const API_URL = import.meta.env.VITE_API_URL

export default function App() {
  // TODO (task 5): stop using the imported `services` and load them with
  // fetch + useEffect from `${import.meta.env.BASE_URL}services.json`.
  // Show "Loading services..." while waiting and a friendly message on error.

  return (
    <>
      <header className="site-header">
        <div className="container">
          <p className="eyebrow">Nairobi · Open Mon to Sat, 8am to 7pm</p>
          <h1>Mama Njeri&apos;s Salon</h1>
          <p>Braids, cuts, nails and more. Book your visit in one minute.</p>
        </div>
      </header>

      <main className="container">
        <section aria-labelledby="services-title">
          <h2 id="services-title">Our services</h2>

          {/* A finished example: one ServiceCard with one service. */}
          <p className="muted">Example card (delete it once task 1 works):</p>
          <div className="card-grid">
            <ServiceCard service={services[0]} />
          </div>

          <SearchBox />
          <ServiceList />
        </section>

        <section aria-labelledby="book-title">
          <h2 id="book-title">Book a visit</h2>
          <BookingForm />
        </section>

        <section aria-labelledby="bookings-title">
          <h2 id="bookings-title">Bookings</h2>
          <BookingList />
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>Mama Njeri&apos;s Salon is a made-up business for practice.</p>
          {API_URL && <p className="muted">API: {API_URL}</p>}
        </div>
      </footer>
    </>
  )
}
