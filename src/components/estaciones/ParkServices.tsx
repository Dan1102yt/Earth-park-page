import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowRight, BedDouble, ChefHat, CigaretteOff, PawPrint, ShoppingBag, SquareParking, Toilet, UtensilsCrossed, Wifi, type LucideIcon } from 'lucide-react'

// Servicios con página propia: tarjeta con descripción corta y enlace
const FEATURED: { key: string; icon: LucideIcon; to: string }[] = [
  { key: 'lodging', icon: BedDouble, to: '/hospedaje' },
  { key: 'gastronomy', icon: ChefHat, to: '/gastronomia' },
]

// Servicios del parque: solo etiquetas cortas, sin condiciones (horarios, costos, etc.)
const SERVICES: { key: string; icon: LucideIcon }[] = [
  { key: 'parking', icon: SquareParking },
  { key: 'pets', icon: PawPrint },
  { key: 'restaurant', icon: UtensilsCrossed },
  { key: 'restrooms', icon: Toilet },
  { key: 'shop', icon: ShoppingBag },
  { key: 'smokeFree', icon: CigaretteOff },
  { key: 'wifi', icon: Wifi },
]

const CARD = 'rounded-2xl border border-bosque/10 dark:border-crema/10 bg-white dark:bg-bosque-surface shadow-sm'
const ICON_WRAP = 'flex items-center justify-center w-12 h-12 shrink-0 rounded-full bg-musgo/15 dark:bg-dorado/15'

export function ParkServices() {
  const { t } = useTranslation()

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <h2 className="font-heading text-3xl md:text-4xl text-bosque dark:text-crema text-center mb-10">{t('services.heading')}</h2>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto mb-4">
        {FEATURED.map(({ key, icon: Icon, to }, i) => (
          <motion.li
            key={key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.05, duration: 0.5, ease: 'easeOut' }}
          >
            <Link
              to={to}
              className={`group flex h-full items-start gap-4 px-5 py-5 transition-colors hover:border-terracota/40 dark:hover:border-dorado/40 ${CARD}`}
            >
              <span className={ICON_WRAP}>
                <Icon size={24} strokeWidth={1.75} className="text-bosque dark:text-dorado" aria-hidden />
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-heading font-medium text-lg leading-snug text-carbon dark:text-crema">{t(`services.featured.${key}.title`)}</span>
                <span className="font-body text-sm leading-relaxed text-carbon/75 dark:text-crema/75">{t(`services.featured.${key}.description`)}</span>
                <span className="mt-1 inline-flex items-center gap-1 font-body text-sm font-medium text-terracota dark:text-dorado">
                  {t('services.featuredCta')}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>

      {/* flex-wrap centrado: la última fila queda centrada en vez de dejar una tarjeta huérfana a la izquierda */}
      <ul className="flex flex-wrap justify-center gap-4">
        {SERVICES.map(({ key, icon: Icon }, i) => (
          <motion.li
            key={key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.05, duration: 0.5, ease: 'easeOut' }}
            className={`w-[calc(50%-8px)] sm:w-[calc(25%-12px)] lg:w-[calc((100%-96px)/7)] flex flex-col items-center justify-start gap-3 text-center px-3 py-5 ${CARD}`}
          >
            <span className={ICON_WRAP}>
              <Icon size={24} strokeWidth={1.75} className="text-bosque dark:text-dorado" aria-hidden />
            </span>
            <span className="font-heading font-medium text-base leading-snug text-carbon dark:text-crema">{t(`services.items.${key}`)}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
