import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '../ui/Button'
import { asset } from '../../lib/asset'
import type { IncludeSection } from '../../config/plans'

export interface PlanMeta {
  slug: string
  price?: number
  images: string[]
  /** Portada de la tarjeta en escritorio, ≥768px (default: images[0]) */
  cover?: string
  /** Portada de la tarjeta en celular, <768px (default: cover). Ideal vertical. */
  coverMobile?: string
  /** object-position de la portada en celular (<768px). Ej. "50% 30%" */
  coverPositionMobile?: string
  /** object-position de la portada en escritorio (≥768px) */
  coverPositionDesktop?: string
  /** object-position por foto en la galería del modal (mismo índice que images) */
  objectPositions?: (string | undefined)[]
  institutional?: boolean
}

export interface PlanText {
  title: string
  duration?: string
  badge?: string
  description: string
  includes?: Partial<Record<IncludeSection, string[]>>
  /** Ítem de "Incluye" que se resalta (ej. Souvenir) */
  highlight?: string
  excludes?: string
}

export type Plan = PlanMeta & PlanText

/**
 * Formatea un precio en COP según el idioma.
 * es → "$60.000"   ·   en → "COP $60,000" (para que no se lea como dólares)
 */
export function formatPrice(value: number, lang: string): string {
  const isEn = lang.startsWith('en')
  const digits = String(value).replace(/\B(?=(\d{3})+(?!\d))/g, isEn ? ',' : '.')
  return isEn ? `COP $${digits}` : `$${digits}`
}

// skip: números que ya no existen (duplicados movidos a fotos-originales/duplicados)
const numbered = (slug: string, count: number, skip: number[] = [], ext = 'webp') =>
  Array.from({ length: count }, (_, i) => i + 1)
    .filter((n) => !skip.includes(n))
    .map((n) => asset(`/images/planes/${slug}/${slug}-${n}.${ext}`))

// Fotos de alta resolución por plan (variantes y medidas en planImages.ts)
const planPhoto = (folder: string) => (name: string) => asset(`/images/planes/${folder}/${name}.webp`)
const macanal = (name: string) => planPhoto('conoce-y-descansa-en-macanal')(`macanal-${name}`)
const tesoros = planPhoto('tesoros-del-valle-de-tenza')
const hollywood = planPhoto('hollywood-boyacense')
const vive = planPhoto('vive-earth-park')

// Valores por persona en COP — tarifa vigente desde el 22 de noviembre de 2026
// (Hollywood Boyacense actualizado a $233.000).
// (Fecha solo como referencia interna; no se muestra en la web.)
export const planMetas: PlanMeta[] = [
  {
    slug: 'tesoros-del-valle-de-tenza',
    price: 954000,
    images: [
      tesoros('tesoros-portada-1'),
      tesoros('tesoros-portada-2'),
      tesoros('tesoros-vista-embalse'),
      tesoros('tesoros-lancha-1'),
      tesoros('tesoros-lancha-2'),
      tesoros('tesoros-kayak'),
      tesoros('tesoros-tunel'),
      tesoros('tesoros-cascada-grupo'),
      tesoros('tesoros-cascada-rocas'),
      tesoros('tesoros-grupo-parque'),
      tesoros('tesoros-grupo-arco'),
      tesoros('tesoros-almuerzo'),
      tesoros('tesoros-velas'),
    ],
    // Escritorio: embalse (recorta cielo); celular: cascada con el grupo al pie
    cover: tesoros('tesoros-portada-1'),
    coverMobile: tesoros('tesoros-portada-2'),
    coverPositionMobile: '50% 80%',
    coverPositionDesktop: '50% 80%',
    // Encuadre sobre el sujeto de cada foto (mismo índice que images)
    objectPositions: [undefined, '50% 80%', '45% 50%', '50% 68%', '50% 62%', '50% 50%', '50% 50%', '50% 70%', '50% 55%', '50% 55%', '50% 62%', '50% 50%', '50% 45%'],
  },
  {
    slug: 'conoce-y-descansa-en-macanal',
    price: 543000,
    images: [
      macanal('portada-1'),
      macanal('portada-2'),
      macanal('piscina-lago-h'),
      macanal('lancha'),
      macanal('piscina-lago-v'),
      macanal('parque'),
      macanal('cascada'),
      macanal('atardecer-h'),
      macanal('atardecer-v'),
      macanal('moto-acuatica'),
    ],
    // Sin horizontales en las fotos nuevas: escritorio recorta la franja de embalse y nubes de una vertical;
    // celular: pareja frente al letrero MACANAL
    cover: macanal('portada-1'),
    coverMobile: macanal('portada-2'),
    coverPositionMobile: '50% 46%',
    coverPositionDesktop: '50% 52%',
    // Encuadre propio de las verticales en el visor 4/3 del escritorio
    objectPositions: [undefined, '50% 45%', undefined, undefined, '50% 60%', undefined, undefined, undefined, '50% 45%', undefined],
  },
  {
    slug: 'hollywood-boyacense',
    price: 233000,
    images: [
      hollywood('hollywood-letrero-macanal'),
      hollywood('hollywood-lancha'),
      hollywood('hollywood-luna-atardecer'),
      hollywood('hollywood-globo-luces'),
      hollywood('hollywood-piramide'),
      hollywood('hollywood-mariposa'),
    ],
    cover: hollywood('hollywood-letrero-macanal'),
    coverMobile: hollywood('hollywood-lancha'),
    coverPositionMobile: '50% 50%',
    coverPositionDesktop: '50% 73%',
    // La 1 (letrero) toma coverPositionDesktop en escritorio; el resto, sobre su sujeto
    objectPositions: [undefined, '50% 70%', '50% 45%', '50% 50%', '50% 45%', '50% 55%'],
  },
  {
    slug: 'vive-earth-park',
    price: 60000,
    images: [
      vive('vive-luna-dia'),
      vive('vive-atardecer-banca'),
      vive('vive-mesa-mirador'),
      vive('vive-perro'),
      vive('vive-luna-noche'),
      vive('vive-luces-grupo'),
      vive('vive-luces-venado'),
      vive('vive-luces-corazon'),
      vive('vive-escalera-luces'),
    ],
    // Portada = primera foto del modal (celular y escritorio)
    cover: vive('vive-luna-dia'),
    coverPositionMobile: '50% 40%',
    // 16/10 muestra ~35% del alto: centra al hombre y deja ver la curva inferior de la luna
    coverPositionDesktop: '50% 58%',
    // La 1 es la portada: toma su coverPosition; el resto, sobre su sujeto
    objectPositions: [undefined, '50% 55%', undefined, '50% 55%', '50% 55%', '50% 65%', '50% 55%', '50% 55%', '50% 60%'],
  },
  {
    slug: 'plan-empresas-instituciones',
    images: numbered('instituciones', 6, [4]), // 4 era copia exacta de 3
    institutional: true,
  },
]

export function usePlans(): Plan[] {
  const { t } = useTranslation()
  const texts = t('plans.items', { returnObjects: true }) as Record<string, PlanText>
  return planMetas.map((meta) => ({ ...meta, ...texts[meta.slug] }))
}

export function PlansPreview() {
  const { t, i18n } = useTranslation()
  const plans = usePlans()

  return (
    <section className="py-24 bg-crema dark:bg-bosque-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-4xl md:text-5xl text-bosque dark:text-crema text-center mb-12">{t('plansTeaser.heading')}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
              className="bg-white dark:bg-bosque-surface rounded-2xl overflow-hidden shadow-sm"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={plan.images[0]} alt={plan.title} loading="lazy" className="w-full h-full object-cover" />
                {plan.badge && (
                  <span className="absolute top-3 right-3 bg-dorado text-carbon font-heading text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full">
                    {plan.badge}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg text-bosque dark:text-crema mb-1 leading-tight">{plan.title}</h3>
                {plan.duration && <p className="font-body text-carbon/60 dark:text-crema/60 text-xs mb-2">{plan.duration}</p>}
                {plan.price && <p className="font-heading text-2xl text-terracota dark:text-dorado">{formatPrice(plan.price, i18n.language)}</p>}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/planes-turisticos">
            <Button variant="terracota" size="lg">{t('plansTeaser.cta')}</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
