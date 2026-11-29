import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { PageHeaderBand } from '../components/ui/PageHeaderBand'
import { Modal } from '../components/ui/Modal'
import { GlowCard } from '../components/ui/GlowCard'
import { IceCreamCone } from 'lucide-react'
import { asset } from '../lib/asset'

interface DishMeta {
  id: string
  emoji: string
  featured?: boolean
  /** Solo fotos reales de Earth Park; sin foto la tarjeta es solo de texto */
  image?: string
}

interface DishText {
  name: string
  description: string
  side?: string
}

type Dish = DishMeta & DishText

// Sin foto real del plato: tarjeta solo de texto (no usar fotos de stock ni placeholders)
const breakfastMetas: DishMeta[] = [
  { id: 'caldo', emoji: '🍲', featured: true },
  { id: 'arepa', emoji: '🫓' },
  { id: 'huevos', emoji: '🍳' },
]

const dinnerMetas: DishMeta[] = [
  { id: 'hamburguesa', emoji: '🍔', featured: true, image: asset('/images/gastronomia/gastronomia-hamburguesa-earth-park.jpg') },
  { id: 'pechuga', emoji: '🍗' },
  { id: 'cenaValle', emoji: '🍽️' },
]

// Otros sabores: solo texto con icono (agregar foto solo cuando exista una real del parque)
const otherFlavorMetas = [
  { id: 'helados', icon: IceCreamCone },
]

function DishModalContent({ dish, featuredBadge }: { dish: Dish; featuredBadge: string }) {
  return (
    <div>
      {dish.image && (
        <div className="relative h-64 sm:h-80">
          <img src={dish.image} alt={dish.name} loading="lazy" className="w-full h-full object-cover" />
          {dish.featured && (
            <span className="absolute top-4 left-4 bg-dorado text-carbon font-heading text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">
              {featuredBadge}
            </span>
          )}
        </div>
      )}
      <div className="p-6 md:p-8">
        {!dish.image && dish.featured && (
          <span className="inline-block mb-4 bg-dorado text-carbon font-heading text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">
            {featuredBadge}
          </span>
        )}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">{dish.emoji}</span>
          <h2 className="font-heading text-3xl text-bosque dark:text-crema">{dish.name}</h2>
        </div>
        <p className="font-body text-carbon dark:text-crema text-body">{dish.description}</p>
        {dish.side && (
          <p className="font-body text-terracota dark:text-dorado text-sm italic leading-relaxed mt-4">
            {dish.side}
          </p>
        )}
      </div>
    </div>
  )
}

function DishCard({ dish, i, dark, onSelect, featuredBadge, seeMore }: { dish: Dish; i: number; dark?: boolean; onSelect: (dish: Dish) => void; featuredBadge: string; seeMore: string }) {
  return (
    <GlowCard glowColor={i % 2 === 0 ? 'yellow' : 'neon'} className={`h-full ${dish.image ? 'md:col-span-2' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
        role="button"
        tabIndex={0}
        onClick={() => onSelect(dish)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(dish) } }}
        className={`relative z-10 h-full cursor-pointer ${dish.image ? 'md:flex' : 'flex flex-col'} ${
          dark
            ? 'bg-crema/5 border border-crema/10 backdrop-blur-sm rounded-3xl overflow-hidden'
            : 'bg-white dark:bg-bosque-surface rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300'
        }`}
      >
        {dish.image && (
          <div className="relative h-56 sm:h-64 md:h-auto md:min-h-72 md:w-1/2 shrink-0 overflow-hidden">
            <img src={dish.image} alt={dish.name} loading="lazy" className="w-full h-full object-cover object-[50%_80%] md:absolute md:inset-0" />
            <span className="absolute top-4 left-4 text-3xl bg-white/90 dark:bg-bosque-surface/90 rounded-full w-12 h-12 flex items-center justify-center">
              {dish.emoji}
            </span>
            {dish.featured && (
              <span className="absolute top-4 right-4 bg-dorado text-carbon font-heading text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">
                {featuredBadge}
              </span>
            )}
          </div>
        )}

        <div className="flex flex-1 flex-col p-6 md:p-8">
          {!dish.image && (
            <div className="flex items-start justify-between gap-3 mb-5">
              <span className={`text-3xl rounded-full w-14 h-14 flex items-center justify-center ${dark ? 'bg-crema/10' : 'bg-dorado/15 dark:bg-crema/10'}`}>
                {dish.emoji}
              </span>
              {dish.featured && (
                <span className="bg-dorado text-carbon font-heading text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">
                  {featuredBadge}
                </span>
              )}
            </div>
          )}
          <h3 className={`font-heading text-2xl mb-3 ${dark ? 'text-crema' : 'text-bosque dark:text-crema'}`}>
            {dish.name}
          </h3>
          <p className={`font-body text-sm leading-relaxed line-clamp-4 ${dark ? 'text-crema/75' : 'text-carbon/75 dark:text-crema/75'}`}>
            {dish.description}
          </p>
          <span className={`mt-auto pt-5 font-body text-sm font-medium ${dark ? 'text-dorado' : 'text-terracota dark:text-dorado'}`}>
            {seeMore} →
          </span>
        </div>
      </motion.div>
    </GlowCard>
  )
}

export function Gastronomy() {
  const { t } = useTranslation()
  const dishTexts = t('gastronomy.dishes', { returnObjects: true }) as Record<string, DishText>
  const flavorTexts = t('gastronomy.otherFlavors', { returnObjects: true }) as Record<string, { title: string }>
  const breakfast: Dish[] = breakfastMetas.map((m) => ({ ...m, ...dishTexts[m.id] }))
  const dinner: Dish[] = dinnerMetas.map((m) => ({ ...m, ...dishTexts[m.id] }))
  const otherFlavors = otherFlavorMetas.map((m) => ({ ...m, title: flavorTexts[m.id].title }))
  const featuredBadge = t('gastronomy.featuredBadge')
  const seeMore = t('gastronomy.seeMore')
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null)

  return (
    <div className="min-h-screen">
      <PageHeaderBand
        title={t('gastronomy.heading')}
        subtitle={t('gastronomy.subtitle')}
      />

      {/* Desayuno — tono cálido, amanecer */}
      <section className="bg-gradient-to-b from-dorado/15 via-crema/80 to-crema/80 dark:from-terracota/10 dark:via-bosque-deep/80 dark:to-bosque-deep/80 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-bosque dark:text-crema mb-2">{t('gastronomy.breakfastHeading')}</h2>
            <p className="font-heading text-terracota dark:text-dorado text-sm uppercase tracking-wide">
              {t('gastronomy.breakfastHours')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {breakfast.map((dish, i) => (
              <DishCard key={dish.id} dish={dish} i={i} onSelect={setSelectedDish} featuredBadge={featuredBadge} seeMore={seeMore} />
            ))}
          </div>
        </div>
      </section>

      {/* Cena — tono profundo, atardecer/noche */}
      <section className="bg-bosque dark:bg-bosque-deep py-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-terracota/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-carbon/20 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-crema mb-2">{t('gastronomy.dinnerHeading')}</h2>
            <p className="font-heading text-dorado text-sm uppercase tracking-wide">{t('gastronomy.dinnerHours')}</p>
          </motion.div>

          {/* La Boyacense (única con foto real) va a todo el ancho; las demás, en 2 columnas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dinner.map((dish, i) => (
              <DishCard key={dish.id} dish={dish} i={i} dark onSelect={setSelectedDish} featuredBadge={featuredBadge} seeMore={seeMore} />
            ))}
          </div>
        </div>
      </section>

      {/* Otros sabores de Earth Park */}
      <section className="bg-crema/80 dark:bg-bosque-deep/80 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="font-heading text-4xl md:text-5xl text-bosque dark:text-crema text-center mb-12"
          >
            {t('gastronomy.otherFlavorsHeading')}
          </motion.h2>

          <div className="flex flex-wrap justify-center gap-4">
            {otherFlavors.map(({ icon: Icon, ...item }, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: i * 0.06, duration: 0.5, ease: 'easeOut' }}
                className="flex items-center gap-4 rounded-2xl border border-bosque/10 dark:border-crema/10 bg-white dark:bg-bosque-surface shadow-sm px-6 py-5"
              >
                <span className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full bg-musgo/15 dark:bg-dorado/15">
                  <Icon size={24} strokeWidth={1.75} className="text-bosque dark:text-dorado" aria-hidden />
                </span>
                <p className="font-heading text-lg text-carbon dark:text-crema leading-snug">{item.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Modal open={selectedDish !== null} onClose={() => setSelectedDish(null)}>
        {selectedDish && <DishModalContent dish={selectedDish} featuredBadge={featuredBadge} />}
      </Modal>
    </div>
  )
}
