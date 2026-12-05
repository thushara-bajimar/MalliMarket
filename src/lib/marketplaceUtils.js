export const farmerDisplayName = (listing) => listing.farmerName
  || (listing.ownerEmail?.toLowerCase() === 'farmer@mallimarket.com'
    ? 'Demo Farmer'
    : listing.ownerEmail?.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()))
  || 'Local farmer'
