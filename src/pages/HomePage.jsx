import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const products = [
  {
    name: 'Udupi Mallige',
    type: 'Jasmine flowers',
    district: 'Udupi',
    price: '₹1,200 / kg',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-a8njQBvkOKUy4K0VdvI7gUFfRAnmpZp0xO1-5EctEKWxKriDOYliNbZB&s=10',
    alt: 'Pink flower photographed on a soft background',
  },
  {
    name: 'Marigold',
    type: 'Loose flowers',
    district: 'Dakshina Kannada',
    price: '₹120 / kg',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDVMRwf1d7vghwOuC41EbaBboYVwBSo318DWBm5TLA3DQ-1cz2zA_0Sm-U&s=10',
    alt: 'Golden flowers growing in a field',
  },
  {
    name: 'Coastal turmeric',
    type: 'Aromatic crop',
    district: 'Udupi',
    price: '₹180 / kg',
    image: 'https://m.media-amazon.com/images/I/717KSJfCacL.jpg',
    alt: 'A selection of fresh spices and turmeric',
  },
]

const steps = [
  {
    number: '01',
    title: 'Farmers list produce',
    description: 'Share what is ready now or expected from an upcoming harvest.',
  },
  {
    number: '02',
    title: 'Buyers discover and order',
    description: 'Explore local produce, compare indicative prices and send requests.',
  },
  {
    number: '03',
    title: 'Agree on what comes next',
    description: 'Manage orders and discuss future harvest commitments directly.',
  },
]

const benefits = [
  {
    title: 'Reach more buyers',
    description: 'Make local produce easier to discover beyond the farm gate.',
  },
  {
    title: 'See prices clearly',
    description: 'Give both sides a clearer starting point for conversations.',
  },
  {
    title: 'Plan future harvests',
    description: 'Share upcoming availability and discuss expected requirements.',
  },
  {
    title: 'Understand demand',
    description: 'Bring buyer interest and requested quantities into view.',
  },
]

const HomePage = () => (
  <div>
    <section className="bg-soil-50">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-12 lg:px-8 lg:py-20">
        <div>
          <Badge>Udupi &amp; Dakshina Kannada</Badge>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            A better way to grow, find and sell local produce.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-ink-700 sm:text-lg sm:leading-8">
            MalliMarket brings farmers and agricultural buyers together, helping local harvests find a market with clearer prices and a view of future demand.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button as={Link} className="w-full sm:w-auto" to="/marketplace">
              Explore Marketplace
            </Button>
            <Button as={Link} className="w-full sm:w-auto" to="/register" variant="secondary">
              Join as Farmer
            </Button>
          </div>
          <p className="mt-5 text-sm text-ink-500">Flowers, aromatic plants and more from coastal Karnataka.</p>
        </div>
        <div className="relative">
          <img
            alt="Flower field in warm evening light"
            className="aspect-4/3 w-full rounded-card object-cover shadow-card sm:aspect-5/4"
            fetchPriority="high"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbAfjizxKA5dzRVG6pE1lf1P8i2X8CFToGAKn1eb6ppfr5he6jFomTCQI&s=10"
          />
          <p className="mt-3 text-xs text-ink-500">A marketplace for local growers and buyers</p>
        </div>
      </div>
    </section>

    <section className="bg-white py-14 sm:py-18">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 md:items-center md:gap-14 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-700">The challenge</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            Good harvests deserve a clearer path to market.
          </h2>
          <p className="mt-3 text-sm leading-6 text-ink-500">
            Selling perishable produce can be difficult when prices, buyers and demand are uncertain.
          </p>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-ink-700">
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-soil-500" />Dependence on intermediaries can limit farmers’ choices.</li>
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-soil-500" />Unclear prices and demand make planning harder.</li>
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-soil-500" />Fresh harvests need buyers before their value is lost.</li>
          </ul>
        </div>
        <Card className="bg-leaf-50 p-6 sm:p-8">
          <p className="text-sm font-semibold text-leaf-800">A more direct connection</p>
          <p className="mt-3 text-lg font-medium leading-7 text-ink-900">
            MalliMarket gives farmers a place to share available and upcoming produce—and gives buyers a way to discover it, compare prices and express what they need.
          </p>
          <p className="mt-4 text-sm leading-6 text-ink-700">
            Future purchase requests are simulated commitments for planning, not legally binding contracts.
          </p>
        </Card>
      </div>
    </section>

    <section className="bg-soil-50 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          description="A simple place to start for growers and buyers."
          eyebrow="How it works"
          title="From harvest to a clearer plan"
        />
        <div className="mt-9 grid gap-7 md:grid-cols-3 md:gap-8">
          {steps.map((step) => (
            <div className="border-t border-soil-200 pt-5" key={step.number}>
              <span className="text-sm font-bold tracking-wider text-leaf-700">{step.number}</span>
              <h3 className="mt-3 text-lg font-semibold text-ink-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-500">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          description="A few examples of the flowers and crops grown across the region. All names, prices and availability shown here are sample data."
          eyebrow="Local produce"
          title="A first look at the marketplace"
          action={(
            <Button as={Link} className="w-full sm:w-auto" to="/marketplace" variant="secondary">
              Browse marketplace
            </Button>
          )}
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card className="overflow-hidden" key={product.name}>
              <img
                alt={product.alt}
                className="aspect-16/10 w-full object-cover"
                loading="lazy"
                src={product.image}
              />
              <div className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-ink-900">{product.name}</h3>
                    <p className="mt-1 text-sm text-ink-500">{product.type} · {product.district}</p>
                  </div>
                  <Badge tone="neutral">Sample</Badge>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-soil-100 pt-4">
                  <p className="text-sm text-ink-500">Indicative price <span className="block font-semibold text-ink-900">{product.price}</span></p>
                  <Link className="shrink-0 text-sm font-semibold text-leaf-700 hover:text-leaf-900 focus-visible:ring-2 focus-visible:ring-leaf-500 focus-visible:ring-offset-2" to="/marketplace">
                    View listings <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
        {/* <p className="mt-4 text-xs text-ink-500">Sample examples only—not live prices or offers. Product photos are illustrative.</p> */}
      </div>
    </section>

    <section className="bg-leaf-50 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          description="Useful information for people growing produce and the people looking to buy it."
          eyebrow="Why MalliMarket"
          title="A little more clarity for both sides"
        />
        <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <div className="border-t border-leaf-200 pt-4" key={benefit.title}>
              <h3 className="font-semibold text-ink-900">{benefit.title}</h3>
              <p className="mt-1 text-sm leading-6 text-ink-700">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-leaf-900 px-4 py-12 text-center sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold text-leaf-200">Growing Together. Selling Smarter.</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Better connections start with a conversation.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-leaf-100 sm:text-base">
          Join local growers or explore produce from Udupi and Dakshina Kannada.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button as={Link} className="w-full sm:w-auto" to="/register" variant="secondary">
            Join MalliMarket
          </Button>
          <Button as={Link} className="w-full sm:w-auto" to="/marketplace" variant="secondary">
            Explore produce
          </Button>
        </div>
      </div>
    </section>
  </div>
)

export default HomePage
