import { renderToString } from 'react-dom/server'
import App from './App'

export function render(slug: string): string {
  return renderToString(<App slug={slug} />)
}

export { servicePages, SITE_URL } from './data/pages'
export { faqData, siteData } from './data/content'
export { pricingData } from './data/content'
export { spbDistricts, loDistricts } from './data/pages'
