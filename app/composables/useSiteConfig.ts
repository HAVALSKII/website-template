
import { siteConfig } from '~/config/site'

export const useSiteConfig = () => {
  return readonly(siteConfig)
}
