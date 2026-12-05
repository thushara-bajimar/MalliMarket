import { useState } from 'react'
import Button from './Button.jsx'
import Input from './Input.jsx'

const categories = ['Flowers', 'Aromatic Plants', 'Medicinal Plants', 'Other']
const units = ['kg', 'bunches', 'packets']

const makeFormValues = (listing) => ({
  productName: listing?.productName ?? '',
  category: listing?.category ?? 'Flowers',
  description: listing?.description ?? '',
  quantity: listing ? String(listing.quantity) : '',
  unit: listing?.unit ?? 'kg',
  price: listing ? String(listing.price) : '',
  district: listing?.district ?? 'Udupi',
  location: listing?.location ?? '',
  harvestDate: listing?.harvestDate ?? '',
  imageUrl: listing?.imageUrl ?? '',
})

const selectClass = 'min-h-11 w-full rounded-xl border border-soil-200 bg-white px-3.5 text-sm text-ink-900 outline-none focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100'

const FarmerListingForm = ({ listing, onSubmit, onCancel }) => {
  const [values, setValues] = useState(() => makeFormValues(listing))
  const [errors, setErrors] = useState({})

  const updateField = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    const requiredFields = ['productName', 'category', 'description', 'quantity', 'unit', 'price', 'district', 'location', 'harvestDate']

    requiredFields.forEach((field) => {
      if (!String(values[field]).trim()) nextErrors[field] = 'This field is required.'
    })

    const quantity = Number(values.quantity)
    const price = Number(values.price)
    if (values.quantity !== '' && (!Number.isFinite(quantity) || quantity < 0 || (!listing && quantity === 0))) {
      nextErrors.quantity = listing ? 'Quantity must be zero or more.' : 'Enter a quantity greater than zero.'
    } else if (values.unit !== 'kg' && !Number.isInteger(quantity)) {
      nextErrors.quantity = 'Use a whole number for bunches or packets.'
    }
    if (values.price !== '' && (!Number.isFinite(price) || price <= 0)) {
      nextErrors.price = 'Enter a price greater than zero.'
    }
    if (values.imageUrl.trim()) {
      try {
        const imageUrl = new URL(values.imageUrl.trim())
        if (!['http:', 'https:'].includes(imageUrl.protocol)) throw new Error('Invalid protocol')
      } catch {
        nextErrors.imageUrl = 'Enter a valid http or https image URL.'
      }
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    onSubmit({
      ...values,
      productName: values.productName.trim(),
      description: values.description.trim(),
      quantity,
      price,
      location: values.location.trim(),
      imageUrl: values.imageUrl.trim(),
    })
  }

  return (
    <form className="grid gap-4" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input autoComplete="off" error={errors.productName} id="listing-name" label="Product name" name="productName" onChange={updateField} placeholder="e.g. Udupi Mallige" value={values.productName} />
        <div className="grid gap-1.5">
          <label className="text-sm font-semibold text-ink-900" htmlFor="listing-category">Category</label>
          <select aria-invalid={Boolean(errors.category)} className={selectClass} id="listing-category" name="category" onChange={updateField} value={values.category}>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </div>
      </div>
      <div className="grid gap-1.5">
        <label className="text-sm font-semibold text-ink-900" htmlFor="listing-description">Description</label>
        <textarea aria-describedby={errors.description ? 'listing-description-error' : undefined} aria-invalid={Boolean(errors.description)} className={`min-h-24 w-full resize-y rounded-xl border bg-white px-3.5 py-3 text-sm text-ink-900 outline-none placeholder:text-ink-500 focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100 ${errors.description ? 'border-red-400' : 'border-soil-200'}`} id="listing-description" name="description" onChange={updateField} placeholder="Describe quality, harvest or packing details" value={values.description} />
        {errors.description && <p className="text-xs text-red-700" id="listing-description-error">{errors.description}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Input error={errors.quantity} id="listing-quantity" label="Available quantity" min="0" name="quantity" onChange={updateField} step="any" type="number" value={values.quantity} />
        <div className="grid gap-1.5">
          <label className="text-sm font-semibold text-ink-900" htmlFor="listing-unit">Unit</label>
          <select className={selectClass} id="listing-unit" name="unit" onChange={updateField} value={values.unit}>
            {units.map((unit) => <option key={unit}>{unit}</option>)}
          </select>
        </div>
        <Input error={errors.price} id="listing-price" label="Price per unit (₹)" min="0.01" name="price" onChange={updateField} step="0.01" type="number" value={values.price} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label className="text-sm font-semibold text-ink-900" htmlFor="listing-district">District</label>
          <select className={selectClass} id="listing-district" name="district" onChange={updateField} value={values.district}>
            <option>Udupi</option>
            <option>Dakshina Kannada</option>
          </select>
        </div>
        <Input error={errors.location} id="listing-location" label="Village or location" name="location" onChange={updateField} placeholder="e.g. Shankarapura" value={values.location} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input error={errors.harvestDate} id="listing-harvest-date" label="Harvest / expected availability" name="harvestDate" onChange={updateField} type="date" value={values.harvestDate} />
        <Input error={errors.imageUrl} hint="Optional; use a public image URL." id="listing-image-url" label="Product image URL" name="imageUrl" onChange={updateField} placeholder="https://example.com/image.jpg" type="url" value={values.imageUrl} />
      </div>
      <div className="flex flex-col-reverse gap-3 border-t border-soil-100 pt-4 sm:flex-row sm:justify-end">
        <Button onClick={onCancel} variant="secondary">Cancel</Button>
        <Button type="submit">{listing ? 'Save changes' : 'Add listing'}</Button>
      </div>
    </form>
  )
}

export default FarmerListingForm
