import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PageHeaderBand } from '../components/ui/PageHeaderBand'
import { Modal } from '../components/ui/Modal'
import { ModalGallery } from '../components/ui/ModalGallery'
import { GlowCard } from '../components/ui/GlowCard'
import { asset } from '../lib/asset'

const MARIPOSA_IMAGES = Array.from({ length: 10 }, (_, i) => asset(`/images/hospedaje/hospedaje-${i + 1}.jpeg`))

interface RoomMeta {
  id: string
  emoji: string
  status: 'available' | 'coming-soon'
  /** Solo fotos reales de Earth Park; sin fotos la tarjeta es solo de texto */
  images?: string[]
}

interface RoomText {
  name: string
  concept: string
  designNote?: string
  amenities?: string[]
}

type Room = RoomMeta & RoomText

// Solo Mariposa tiene fotos reales; las demás van sin foto (no usar stock ni placeholders)
const roomMetas: RoomMeta[] = [
  { id: 'mariposa', emoji: '🦋', status: 'available', images: MARIPOSA_IMAGES },
  { id: 'ancestros', emoji: '🌾', status: 'available' },
  { id: 'colibri', emoji: '🐦', status: 'coming-soon' },
  { id: 'orquidea', emoji: '🌸', status: 'coming-soon' },
  { id: 'frailejon', emoji: '🌿', status: 'coming-soon' },
]

function StatusBadge({ status, label, className = '' }: { status: RoomMeta['status']; label: string; className?: string }) {
  return (
    <span
      className={`font-heading text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full ${
        status === 'available' ? 'bg-musgo text-crema' : 'bg-dorado text-carbon'
      } ${className}`}
    >
      {label}
    </span>
  )
}

function RoomCarousel({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0)

  return (
    <div className="relative w-full h-full group/carousel">
      <img src={images[index]} alt={`${alt} — foto ${index + 1}`} loading="lazy" className="w-full h-full object-cover" />
      <button
        type="button"
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIndex((i) => (i - 1 + images.length) % images.length) }}
        aria-label="Foto anterior"
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-carbon/50 hover:bg-carbon/70 text-crema rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIndex((i) => (i + 1) % images.length) }}
        aria-label="Foto siguiente"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-carbon/50 hover:bg-carbon/70 text-crema rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity"
      >
        <ChevronRight size={18} />
      </button>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
        {images.map((_, i) => (
          <span key={i} className={`w-1.5 h-1.5 rounded-full ${i === index ? 'bg-crema' : 'bg-crema/40'}`} />
        ))}
      </div>
    </div>
  )
}

function RoomModalContent({ room, statusLabel, detailsLabel }: { room: Room; statusLabel: string; detailsLabel: string }) {
  return (
    <div>
      {room.images && <ModalGallery images={room.images} alt={room.name} />}
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3 mb-4 pr-10">
          <span className="text-3xl">{room.emoji}</span>
          <h2 className="font-heading text-3xl text-bosque dark:text-crema">{room.name}</h2>
          <StatusBadge status={room.status} label={statusLabel} className="ml-auto shrink-0" />
        </div>

        <p className="font-body text-carbon dark:text-crema text-body mb-6">{room.concept}</p>

        {room.amenities && (
          <>
            <h3 className="font-heading font-bold text-bosque dark:text-crema text-sm uppercase tracking-wide mb-3">{detailsLabel}</h3>
            <ul className="space-y-2 mb-2">
              {room.amenities.map((item) => (
                <li key={item} className="flex gap-2 font-body text-carbon/80 dark:text-crema/80 text-sm leading-snug">
                  <Check size={16} className="text-musgo shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {room.designNote && (
          <p className="font-body text-dorado/90 dark:text-dorado text-sm italic leading-relaxed mt-2">
            {room.designNote}
          </p>
        )}
      </div>
    </div>
  )
}

export function Lodging() {
  const { t } = useTranslation()
  const texts = t('lodging.rooms', { returnObjects: true }) as Record<string, RoomText>
  const rooms: Room[] = roomMetas.map((meta) => ({ ...meta, ...texts[meta.id] }))
  const statusLabels = { available: t('lodging.statusAvailable'), 'coming-soon': t('lodging.statusComingSoon') }
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)

  return (
    <div className="min-h-screen">
      <PageHeaderBand
        title={t('lodging.heading')}
        subtitle={t('lodging.subtitle')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Mariposa (única con fotos) a todo el ancho; las demás, tarjetas de texto en 1 / 2 / 4 columnas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {rooms.map((room, i) => (
            <GlowCard key={room.id} glowColor={i % 2 === 0 ? 'yellow' : 'neon'} className={`h-full ${room.images ? 'sm:col-span-2 lg:col-span-4' : ''}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: i * 0.06, duration: 0.6, ease: 'easeOut' }}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedRoom(room)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedRoom(room) } }}
                className={`relative z-10 h-full bg-white dark:bg-bosque-surface rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer ${
                  room.images ? 'md:flex' : 'flex flex-col'
                } ${room.status === 'coming-soon' ? 'ring-2 ring-dorado/40' : ''}`}
              >
                {room.images && (
                  <div className="relative h-64 sm:h-80 md:h-auto md:min-h-96 md:w-1/2 shrink-0 overflow-hidden">
                    <div className="absolute inset-0">
                      <RoomCarousel images={room.images} alt={room.name} />
                    </div>
                    <span className="absolute top-4 left-4 text-3xl bg-white/90 dark:bg-bosque-surface/90 rounded-full w-12 h-12 flex items-center justify-center">
                      {room.emoji}
                    </span>
                    <StatusBadge status={room.status} label={statusLabels[room.status]} className="absolute top-4 right-4" />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  {!room.images && (
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <span className="text-3xl rounded-full w-14 h-14 flex items-center justify-center bg-dorado/15 dark:bg-crema/10">
                        {room.emoji}
                      </span>
                      <StatusBadge status={room.status} label={statusLabels[room.status]} />
                    </div>
                  )}
                  <h3 className="font-heading text-2xl text-bosque dark:text-crema mb-3">{room.name}</h3>
                  <p className="font-body text-carbon dark:text-crema text-body mb-3">
                    {room.concept}
                  </p>
                  {room.designNote && (
                    <p className="font-body text-dorado/90 dark:text-dorado text-xs italic leading-relaxed">
                      {room.designNote}
                    </p>
                  )}
                  {/* En la tarjeta ancha (con fotos) se muestran los detalles para no dejar espacio vacío */}
                  {room.images && room.amenities && (
                    <ul className="hidden md:block space-y-2 mt-2">
                      {room.amenities.map((item) => (
                        <li key={item} className="flex gap-2 font-body text-carbon/80 dark:text-crema/80 text-sm leading-snug">
                          <Check size={16} className="text-musgo shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {room.images && (
                    <span className="mt-auto pt-6 font-body text-sm font-medium text-terracota dark:text-dorado">
                      {t('gastronomy.seeMore')} →
                    </span>
                  )}
                </div>
              </motion.div>
            </GlowCard>
          ))}
        </div>
      </div>

      <Modal open={selectedRoom !== null} onClose={() => setSelectedRoom(null)}>
        {selectedRoom && (
          <RoomModalContent room={selectedRoom} statusLabel={statusLabels[selectedRoom.status]} detailsLabel={t('lodging.detailsLabel')} />
        )}
      </Modal>
    </div>
  )
}
