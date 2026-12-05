const formatCurrency = (value) => `₹${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`

const availableListings = (listings) => listings.filter(
  (listing) => listing.status === 'active' && Number(listing.quantity) > 0,
)

const formatProducts = (products) => products.map(
  (listing) => `${listing.productName} — ${listing.quantity} ${listing.unit} at ${formatCurrency(listing.price)} per unit (${listing.location}, ${listing.district})`,
).join('\n')

const farmerReply = (question, listings, orders) => {
  const active = availableListings(listings)
  const pendingOrders = orders.filter((order) => order.type === 'regular' && order.status === 'pending')
  const pendingPreorders = orders.filter((order) => order.type === 'preorder' && order.status === 'pending')

  if (/(?:which|what).*(?:available|currently listed)|my products/i.test(question)) {
    return active.length
      ? `Your active listings are:\n${formatProducts(active)}`
      : 'You do not have any active listings right now. Add a listing to make produce discoverable.'
  }
  if (/pending|how many orders|orders.*status/i.test(question)) {
    return `You have ${pendingOrders.length} pending regular order${pendingOrders.length === 1 ? '' : 's'} and ${pendingPreorders.length} pending pre-order request${pendingPreorders.length === 1 ? '' : 's'}. Open Orders & requests to review them.`
  }
  if (/highest interest|buyer interest|most orders|most requests|popular/i.test(question)) {
    const interest = new Map()
    orders.forEach((order) => {
      const current = interest.get(order.listingId) ?? { name: order.productName, count: 0 }
      current.count += 1
      interest.set(order.listingId, current)
    })
    const ranked = [...interest.values()].sort((first, second) => second.count - first.count).slice(0, 3)
    return ranked.length
      ? `Listings with the most recorded orders or requests:\n${ranked.map((item) => `${item.name}: ${item.count} recorded request${item.count === 1 ? '' : 's'}`).join('\n')}\nThis counts records in the local demo, including requests that were later rejected.`
      : 'No buyer orders or requests have been recorded for your listings yet.'
  }
  if (/total value|listing value|worth/i.test(question)) {
    const total = active.reduce((sum, listing) => sum + Number(listing.quantity) * Number(listing.price), 0)
    return `The estimated listed value of your active available quantities is ${formatCurrency(total)} (quantity × your listed price). This is an estimate from demo listings, not guaranteed earnings or a market valuation.`
  }
  if (/improve|better listing|listing tips|description|photos/i.test(question)) {
    const incomplete = listings.filter((listing) => !listing.description?.trim() || !listing.location?.trim() || !listing.harvestDate || !listing.imageUrl?.trim())
    const names = incomplete.map((listing) => listing.productName)
    return names.length
      ? `A quick completeness check found ${names.join(', ')} could use more detail. Add an accurate description, village/location, expected harvest date and a representative photo where possible. Clear unit and availability details help buyers compare.`
      : 'Your current listings include descriptions, locations and harvest dates. Keep quantities and expected dates current, use clear product photos, and describe quality or packing details buyers can verify.'
  }
  if (/price|pricing|selling price/i.test(question)) {
    return 'Before setting a price, consider your cultivation and packing costs, quality/grade, unit, transport, harvest timing and recent buyer offers. Compare like-for-like units and treat sample prices here as examples—not live market guidance.'
  }
  return 'I can summarize your active products, pending orders and pre-orders, recorded buyer interest, estimated listed value, or share listing and pricing considerations. I use only the data available in this browser demo.'
}

const buyerReply = (question, listings, orders, buyerEmail) => {
  const available = availableListings(listings)
  if (/flower|flowers/i.test(question) && /udupi/i.test(question)) {
    const products = available.filter((listing) => listing.category === 'Flowers' && listing.district === 'Udupi')
    return products.length
      ? `Currently listed flowers in Udupi:\n${formatProducts(products)}`
      : 'There are no currently available flower listings in Udupi in the shared marketplace data.'
  }
  if (/price|cost|₹|rupee/i.test(question) && /between|under|below|less than|above|over|more than|range/i.test(question)) {
    const amounts = (question.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((value) => Number(value.replace(/,/g, '')))
    if (!amounts.length || (/between|range/i.test(question) && amounts.length < 2)) {
      return 'Please include a price limit or a minimum and maximum, for example “products between ₹100 and ₹200”.'
    }
    let minimum = 0
    let maximum = Number.POSITIVE_INFINITY
    if (/under|below|less than/i.test(question)) maximum = amounts[0]
    else if (/above|over|more than/i.test(question)) minimum = amounts[0]
    else if (amounts.length >= 2) [minimum, maximum] = [Math.min(amounts[0], amounts[1]), Math.max(amounts[0], amounts[1])]
    const matches = available.filter((listing) => Number(listing.price) >= minimum && Number(listing.price) <= maximum)
    return matches.length
      ? `Available listings in that price range (prices are per listing unit):\n${formatProducts(matches)}`
      : 'No currently available listings match that price range in the shared marketplace data.'
  }
  if (/highest quantity|most quantity|largest quantity|most available/i.test(question)) {
    const highestByUnit = new Map()
    available.forEach((listing) => {
      const current = highestByUnit.get(listing.unit)
      if (!current || Number(listing.quantity) > Number(current.quantity)) highestByUnit.set(listing.unit, listing)
    })
    return highestByUnit.size
      ? `Highest available quantity by unit (different units are not directly comparable):\n${formatProducts([...highestByUnit.values()])}`
      : 'There are no currently available listings to compare.'
  }
  if (/pre.?order/i.test(question)) {
    return 'Open a product with a future harvest date, enter the quantity, proposed price and expected date, then send the request. The farmer can accept or reject it. It is a simulated request, not a legally binding contract, and it does not reserve stock.'
  }
  if (/order|status|my orders/i.test(question)) {
    const buyerOrders = orders.filter((order) => order.buyerEmail === buyerEmail)
    return buyerOrders.length
      ? `Your recorded orders and requests:\n${buyerOrders.slice(0, 6).map((order) => `${order.productName} — ${order.type === 'preorder' ? 'pre-order' : 'regular order'}: ${order.status}, ${order.quantity} ${order.unit}`).join('\n')}\nOpen My Orders for the full details.`
      : 'There are no orders or pre-order requests recorded for your account yet.'
  }
  return 'I can find flowers in Udupi, filter current listings by price, compare available quantities, explain pre-orders, or summarize your order statuses. Answers use current marketplace data in this browser demo.'
}

export const getAssistantReply = ({ question, user, listings, orders }) => {
  const normalized = question.trim()
  if (!normalized) return 'Type a question about current listings, orders or pre-orders.'
  if (user?.role === 'farmer') {
    const ownListings = listings.filter((listing) => listing.ownerEmail?.toLowerCase() === user.email.toLowerCase())
    const ownOrders = orders.filter((order) => order.farmerEmail === user.email.toLowerCase())
    return farmerReply(normalized, ownListings, ownOrders)
  }
  if (user?.role === 'buyer') return buyerReply(normalized, listings, orders, user.email.toLowerCase())
  return 'Browse the marketplace for current listings. Log in as a farmer or buyer for account-specific listing and order summaries.'
}
