import { useState, useEffect, useRef } from 'react'

type Strength = 'Лёгкая' | 'Средняя' | 'Крепкая'

interface TobaccoMix {
  brand: string
  name: string
  percent: number
}

const BRANDS = ['Sebero Black', 'Darkside', 'Overdose', 'BlackBurn', 'MustHave', 'Sebero Classic', 'Satyr', 'Bonche', 'Palitra', "Trofimoff's", 'Baza']

// ── Catalog data (flavors from htreviews.org, ratings where available) ──────
interface CatalogFlavor { name: string; line?: string; rating?: number }
interface MixRecipe { name: string; desc: string; components: { brand: string; flavor: string; percent: number }[] }

const CATALOG: Record<string, CatalogFlavor[]> = {
  'Bonche': [
    { name: 'Honey', line: 'Notes', rating: 4.8 },
    { name: 'Ginger', line: 'Notes', rating: 4.8 },
    { name: 'Dark Chocolate', line: 'Основная', rating: 4.7 },
    { name: 'Coffee', line: 'Основная', rating: 4.7 },
    { name: 'Caramel', line: 'Notes', rating: 4.7 },
    { name: 'Cherry', line: 'Основная' },
    { name: 'Strawberry', line: 'Основная' },
    { name: 'Peach', line: 'Основная' },
    { name: 'Mango', line: 'Основная' },
    { name: 'Mint', line: 'Основная' },
    { name: 'Watermelon', line: 'Основная' },
    { name: 'Lemon', line: 'Основная' },
    { name: 'Salami', line: 'Основная' },
    { name: 'Banana', line: 'Основная' },
  ],
  'Satyr': [
    { name: 'Smena', line: 'Exclusive Collection', rating: 4.8 },
    { name: 'Bom-Byao', line: 'Aroma Collection', rating: 4.2 },
    { name: 'Ice Fruit', line: 'Aroma Collection' },
    { name: 'Scarlet', line: 'Aroma Collection' },
    { name: 'Nice Guy', line: 'Aroma Collection' },
    { name: 'Black Jack', line: 'Aroma Collection' },
    { name: 'Holliwood', line: 'Aroma Collection' },
    { name: 'Tropical Trip', line: 'Aroma Collection' },
    { name: 'X', line: 'Exclusive Collection' },
    { name: 'Moons', line: 'Exclusive Collection' },
  ],
  'MustHave': [
    { name: 'Earl Grey', rating: 4.7 },
    { name: 'Araram', rating: 4.1 },
    { name: 'Груша, лимон и тархун' },
    { name: 'Смородина, апельсин и виноград', rating: 4.2 },
    { name: 'Wildberries' },
    { name: 'Double Berry' },
    { name: 'Lemonade' },
    { name: 'Peach' },
    { name: 'Mango & Orange' },
    { name: 'Melon' },
    { name: 'Strawberry' },
    { name: 'BluRasberry' },
    { name: 'Caribbean Dream' },
    { name: 'Pistachio' },
  ],
  "Trofimoff's": [
    { name: 'Finlandia Vanila', line: 'Terror', rating: 4.7 },
    { name: 'Sri Lanka', line: 'Burley', rating: 4.7 },
    { name: 'Ruby Grapes', line: 'Burley', rating: 4.1 },
    { name: 'Tabak', line: 'Terror' },
    { name: 'Black Plum', line: 'Terror' },
    { name: 'Cherry Cola', line: 'Burley' },
    { name: 'Midnight Espresso', line: 'Terror' },
    { name: 'Orange', line: 'Burley' },
  ],
  'Darkside': [
    { name: 'Crystal Grape', line: 'Core', rating: 4.2 },
    { name: 'Shot', line: 'Core' },
    { name: 'Orangelo', line: 'Core' },
    { name: 'Spice Island', line: 'Rare' },
    { name: 'Cosmo Boy', line: 'Core' },
    { name: 'Cactus Point', line: 'Core' },
    { name: 'Two Apples', line: 'Base' },
    { name: 'Generis', line: 'Core' },
    { name: 'Blaze', line: 'Rare' },
    { name: 'Pink Elephant', line: 'Core' },
    { name: 'Basil Blast', line: 'Rare' },
  ],
  'Overdose': [
    { name: 'Toscana', line: 'No Aroma' },
    { name: 'Carolina', line: 'No Aroma' },
    { name: 'Tangaroa', line: 'No Aroma' },
    { name: 'Apache', line: 'No Aroma' },
    { name: 'Fuego', line: 'No Aroma' },
    { name: 'Sandstorm', line: 'No Aroma' },
    { name: 'Papaya', line: 'Aroma' },
    { name: 'Mango Lassi', line: 'Aroma' },
    { name: 'Kalahari', line: 'No Aroma' },
  ],
  'BlackBurn': [
    { name: 'Peach Ice' },
    { name: 'Grape Ice' },
    { name: 'Lemon Ice' },
    { name: 'Cherry Ice' },
    { name: 'Strawberry Ice' },
    { name: 'Watermelon' },
    { name: 'Mango Lassi' },
    { name: 'Ice Berry' },
    { name: 'Passion Fruit' },
    { name: 'Guava' },
    { name: 'Pineapple' },
    { name: 'Blue Raspberry' },
    { name: 'Cola' },
  ],
  'Sebero Black': [
    { name: 'Blackcurrant' },
    { name: 'Cherry' },
    { name: 'Mint' },
    { name: 'Green Apple' },
    { name: 'Grape' },
    { name: 'Lemon' },
    { name: 'Melon' },
    { name: 'Peach' },
    { name: 'Orange' },
    { name: 'Blueberry' },
    { name: 'Raspberry' },
    { name: 'Watermelon' },
    { name: 'Multifruit' },
    { name: 'Cactus' },
  ],
  'Sebero Classic': [
    { name: 'Cherry' },
    { name: 'Mint' },
    { name: 'Apple' },
    { name: 'Grape' },
    { name: 'Lemon' },
    { name: 'Peach' },
    { name: 'Orange' },
    { name: 'Raspberry' },
    { name: 'Melon' },
    { name: 'Strawberry' },
    { name: 'Blueberry' },
    { name: 'Blackcurrant' },
  ],
  'Palitra': [
    { name: 'Пол-литра' },
    { name: 'Киви' },
    { name: 'Манго' },
    { name: 'Дыня' },
    { name: 'Арбуз' },
    { name: 'Ананас' },
    { name: 'Клубника' },
    { name: 'Вишня' },
    { name: 'Персик' },
    { name: 'Мята' },
    { name: 'Виноград' },
    { name: 'Апельсин' },
  ],
  'Baza': [
    { name: 'Сливочное масло', line: 'Полегче', rating: 4.8 },
    { name: 'Ваниль', line: 'Полегче' },
    { name: 'Корица', line: 'Полегче' },
    { name: 'Мёд', line: 'Основная' },
    { name: 'Табак', line: 'Основная' },
    { name: 'Кофе', line: 'Основная' },
    { name: 'Чай', line: 'Основная' },
    { name: 'Карамель', line: 'Основная' },
  ],
}

const MIX_RECIPES: MixRecipe[] = [
  {
    name: 'Карамельный кофе',
    desc: 'Мягкий кофе с карамельным шлейфом',
    components: [
      { brand: 'Bonche', flavor: 'Coffee', percent: 70 },
      { brand: 'Bonche', flavor: 'Caramel', percent: 30 },
    ],
  },
  {
    name: 'Earl Grey с мёдом',
    desc: 'Классический чай с медовой сладостью',
    components: [
      { brand: 'MustHave', flavor: 'Earl Grey', percent: 70 },
      { brand: 'Bonche', flavor: 'Honey', percent: 30 },
    ],
  },
  {
    name: 'Finlandia Dessert',
    desc: 'Ванильная нота с карамелью',
    components: [
      { brand: "Trofimoff's", flavor: 'Finlandia Vanila', percent: 60 },
      { brand: 'Bonche', flavor: 'Caramel', percent: 40 },
    ],
  },
  {
    name: 'Тёмный шоколад с имбирём',
    desc: 'Насыщенный шоколад с пряным акцентом',
    components: [
      { brand: 'Bonche', flavor: 'Dark Chocolate', percent: 65 },
      { brand: 'Bonche', flavor: 'Ginger', percent: 35 },
    ],
  },
  {
    name: 'Sri Lanka Twist',
    desc: 'Крепкий чайный бёрли со смородиной',
    components: [
      { brand: "Trofimoff's", flavor: 'Sri Lanka', percent: 60 },
      { brand: 'MustHave', flavor: 'Смородина, апельсин и виноград', percent: 40 },
    ],
  },
  {
    name: 'Crystal Summer',
    desc: 'Виноград с освежающей мятой',
    components: [
      { brand: 'Darkside', flavor: 'Crystal Grape', percent: 60 },
      { brand: 'Bonche', flavor: 'Mint', percent: 40 },
    ],
  },
  {
    name: 'Тропик',
    desc: 'Манго с маракуйей',
    components: [
      { brand: 'MustHave', flavor: 'Mango & Orange', percent: 50 },
      { brand: 'Satyr', flavor: 'Tropical Trip', percent: 50 },
    ],
  },
  {
    name: 'Butter Honey',
    desc: 'Нежный сливочный мёд',
    components: [
      { brand: 'Baza', flavor: 'Сливочное масло', percent: 55 },
      { brand: 'Bonche', flavor: 'Honey', percent: 45 },
    ],
  },
  {
    name: 'Desert Storm',
    desc: 'Табачная основа без аромы с кофейной ноткой',
    components: [
      { brand: 'Overdose', flavor: 'Toscana', percent: 60 },
      { brand: 'Bonche', flavor: 'Coffee', percent: 40 },
    ],
  },
  {
    name: 'Smena + Мёд',
    desc: 'Легендарная Смена с медовым акцентом',
    components: [
      { brand: 'Satyr', flavor: 'Smena', percent: 65 },
      { brand: 'Bonche', flavor: 'Honey', percent: 35 },
    ],
  },
]

const STRENGTH_COLOR: Record<Strength, { border: string; bg: string; color: string }> = {
  'Лёгкая':  { border: '#4a9e6a', bg: 'rgba(74,158,106,0.13)',  color: '#4a9e6a' },
  'Средняя': { border: '#c9a84c', bg: 'rgba(201,168,76,0.12)',  color: '#c9a84c' },
  'Крепкая': { border: '#e05252', bg: 'rgba(224,82,82,0.13)',   color: '#e05252' },
}

interface FreqGuest {
  id: number
  name: string
  mix: TobaccoMix[]
  strength: Strength
}

interface Hookah {
  id: number
  mix: TobaccoMix[]
  strength: Strength
  delivered: boolean
  deliveredAt: number | null
  timer15At: number | null
  timer30At: number | null
}

interface TableData {
  id: string
  label: string
  shape: 'rect' | 'circle' | 'wide'
  x: number
  y: number
  w: number
  h: number
  guestName: string
  reserved: boolean
  reservedTime: string
  hookahs: Hookah[]
}

const BASE_TABLES: Omit<TableData, 'guestName' | 'hookahs'>[] = [
  { id: 'room', label: 'Комната', shape: 'rect', x: 10, y: 20, w: 52, h: 120 },
  { id: 't10', label: '10', shape: 'rect', x: 80, y: 20, w: 100, h: 90 },
  { id: 't6', label: '6', shape: 'rect', x: 235, y: 20, w: 100, h: 90 },
  { id: 't5', label: '5', shape: 'rect', x: 390, y: 20, w: 85, h: 90 },
  { id: 't8', label: '8', shape: 'rect', x: 80, y: 130, w: 100, h: 100 },
  { id: 't7', label: '7', shape: 'rect', x: 235, y: 130, w: 100, h: 100 },
  { id: 't4', label: '4', shape: 'rect', x: 390, y: 130, w: 85, h: 100 },
  { id: 't3', label: '3', shape: 'rect', x: 390, y: 250, w: 85, h: 95 },
  { id: 't9', label: '9', shape: 'wide', x: 10, y: 250, w: 170, h: 95 },
  { id: 't1', label: '1', shape: 'circle', x: 178, y: 355, w: 88, h: 88 },
  { id: 't2', label: '2', shape: 'circle', x: 280, y: 355, w: 88, h: 88 },
  { id: 'vip', label: 'VIP', shape: 'rect', x: 390, y: 355, w: 85, h: 85 },
]

function emptyHookah(id: number): Hookah {
  return { id, mix: [{ brand: '', name: '', percent: 100 }], strength: 'Средняя', delivered: false, deliveredAt: null, timer15At: null, timer30At: null }
}

function mixLabel(mix: TobaccoMix[]): string {
  const m = mix ?? []
  if (m.length === 0) return '—'
  return m.map(c => {
    const parts = [c.brand, c.name].filter(Boolean).join(' ')
    return parts ? `${parts} ${c.percent}%` : ''
  }).filter(Boolean).join(' / ') || '—'
}

function MixEditor({ mix, onChange }: { mix: TobaccoMix[], onChange: (m: TobaccoMix[]) => void }) {
  const total = mix.reduce((s, c) => s + (Number(c.percent) || 0), 0)
  const over = total > 100

  function setItem(i: number, patch: Partial<TobaccoMix>) {
    onChange(mix.map((c, idx) => idx === i ? { ...c, ...patch } : c))
  }
  function addItem() {
    const remaining = Math.max(0, 100 - total)
    onChange([...mix, { brand: '', name: '', percent: remaining }])
  }
  function removeItem(i: number) {
    const next = mix.filter((_, idx) => idx !== i)
    onChange(next.length === 0 ? [{ brand: '', name: '', percent: 100 }] : next)
  }

  return (
    <div>
      {mix.map((c, i) => (
        <div key={i} style={{ marginBottom: 10, background: '#0a0906', borderRadius: 8, padding: '8px 10px', border: '1px solid #1e1a12' }}>
          {/* Brand selector */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 7 }}>
            {BRANDS.map(b => (
              <button key={b} onClick={() => setItem(i, { brand: b })} style={{
                padding: '3px 8px', borderRadius: 5, cursor: 'pointer',
                border: `1px solid ${c.brand === b ? '#c9a84c' : '#2a2418'}`,
                background: c.brand === b ? 'rgba(201,168,76,0.12)' : 'transparent',
                color: c.brand === b ? '#c9a84c' : '#5a5040',
                fontSize: 10, fontWeight: 600, fontFamily: "'Inter', sans-serif",
                transition: 'all 0.12s', whiteSpace: 'nowrap',
              }}>{b}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
            <input
              value={c.name}
              onChange={e => setItem(i, { name: e.target.value })}
              placeholder="Вкус / линейка"
              style={{ ...inputStyle, flex: 1, fontSize: 12, padding: '7px 10px' }}
            />
            <select
              value={c.percent}
              onChange={e => setItem(i, { percent: Number(e.target.value) })}
              style={{ ...inputStyle, width: 72, flexShrink: 0, fontSize: 12, padding: '7px 6px', cursor: 'pointer', appearance: 'none', textAlign: 'center' }}
            >
              {Array.from({ length: 20 }, (_, j) => (j + 1) * 5).map(v => (
                <option key={v} value={v}>{v}%</option>
              ))}
            </select>
            {mix.length > 1 && (
              <button onClick={() => removeItem(i)} style={{ background: 'none', border: 'none', color: '#4a2020', fontSize: 16, cursor: 'pointer', lineHeight: 1, padding: '0 2px', flexShrink: 0, transition: 'color 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#b04040')}
                onMouseLeave={e => (e.currentTarget.style.color = '#4a2020')}
              >×</button>
            )}
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {[5, 10, 20, 30, 40].map(v => (
              <button key={v} onClick={() => setItem(i, { percent: v })} style={{
                flex: 1, padding: '3px 0', borderRadius: 5, cursor: 'pointer',
                border: `1px solid ${c.percent === v ? '#c9a84c' : '#2a2418'}`,
                background: c.percent === v ? 'rgba(201,168,76,0.12)' : 'transparent',
                color: c.percent === v ? '#c9a84c' : '#5a5040',
                fontSize: 10, fontWeight: 600, fontFamily: "'Inter', sans-serif",
                transition: 'all 0.12s',
              }}>{v}%</button>
            ))}
          </div>
        </div>
      ))}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {mix.length < 6 && (
          <button onClick={addItem} style={{ background: 'none', border: 'none', color: '#c9a84c', fontSize: 12, cursor: 'pointer', fontFamily: "'Inter', sans-serif", padding: 0 }}>
            + добавить
          </button>
        )}
        <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 600, color: over ? '#e05252' : total === 100 ? '#4a9e6a' : '#7a6e5e' }}>
          {total}% {over ? '⚠ больше 100' : total === 100 ? '✓' : ''}
        </span>
      </div>
    </div>
  )
}

function initTables(): TableData[] {
  return BASE_TABLES.map(b => ({ ...b, guestName: '', reserved: false, reservedTime: '', hookahs: [] }))
}

function tableStatus(t: TableData): 'free' | 'reserved' | 'active' | 'delivered' {
  const hookahs = t.hookahs ?? []
  if (hookahs.length === 0 && !t.guestName && !(t.reserved ?? false)) return 'free'
  if ((t.reserved ?? false) && hookahs.length === 0) return 'reserved'
  if (hookahs.length > 0 && hookahs.every(h => h.delivered)) return 'delivered'
  return 'active'
}

const COLOR = {
  free:      { border: '#c9a84c', bg: 'rgba(201,168,76,0.08)',  dot: '#c9a84c' },
  reserved:  { border: '#9b6dd4', bg: 'rgba(155,109,212,0.10)', dot: '#9b6dd4' },
  active:    { border: '#5b6fa8', bg: 'rgba(91,111,168,0.12)',  dot: '#5b6fa8' },
  delivered: { border: '#4a9e6a', bg: 'rgba(74,158,106,0.12)', dot: '#4a9e6a' },
}

function useNow() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

function fmtCountdown(ms: number) {
  if (ms <= 0) return '00:00'
  const s = Math.ceil(ms / 1000)
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

export default function App() {
  const [tables, setTables] = useState<TableData[]>(initTables)
  const [openId, setOpenId] = useState<string | null>(null)
  const [tab, setTab] = useState<'floor' | 'guests' | 'catalog'>('floor')
  const [catalogBrand, setCatalogBrand] = useState<string>(BRANDS[0])
  const [catalogSearch, setCatalogSearch] = useState('')
  const [freqGuests, setFreqGuests] = useState<FreqGuest[]>(() => {
    try { return JSON.parse(localStorage.getItem('gustou_guests') ?? '[]') } catch { return [] }
  })
  const [assigningGuest, setAssigningGuest] = useState<FreqGuest | null>(null)
  const [editingGuest, setEditingGuest] = useState<FreqGuest | null>(null)
  const [newGuest, setNewGuest] = useState<Omit<FreqGuest, 'id'>>({ name: '', mix: [{ brand: '', name: '', percent: 100 }], strength: 'Средняя' })
  const [showAddForm, setShowAddForm] = useState(false)
  const now = useNow()
  const nameRef = useRef<HTMLInputElement>(null)

  const openTable = tables.find(t => t.id === openId)

  function updateTable(id: string, patch: Partial<TableData>) {
    setTables(prev => prev.map(t => t.id === id ? { ...t, ...patch } : t))
  }

  function updateHookah(tableId: string, hookahId: number, patch: Partial<Hookah>) {
    setTables(prev => prev.map(t =>
      t.id === tableId
        ? { ...t, hookahs: (t.hookahs ?? []).map(h => h.id === hookahId ? { ...h, ...patch } : h) }
        : t
    ))
  }

  function addHookah(tableId: string) {
    setTables(prev => prev.map(t => {
      const hs = t.hookahs ?? []
      if (t.id !== tableId || hs.length >= 5) return t
      const nextId = hs.length > 0 ? Math.max(...hs.map(h => h.id)) + 1 : 1
      return { ...t, hookahs: [...hs, emptyHookah(nextId)] }
    }))
  }

  function removeHookah(tableId: string, hookahId: number) {
    setTables(prev => prev.map(t =>
      t.id === tableId ? { ...t, hookahs: (t.hookahs ?? []).filter(h => h.id !== hookahId) } : t
    ))
  }

  function closeTable(id: string) {
    updateTable(id, { guestName: '', reserved: false, reservedTime: '', hookahs: [] })
    setOpenId(null)
  }

  function addFreqGuest() {
    if (!newGuest.name.trim()) return
    setFreqGuests(prev => [...prev, { ...newGuest, id: Date.now() }])
    setNewGuest({ name: '', mix: [{ brand: '', name: '', percent: 100 }], strength: 'Средняя' })
    setShowAddForm(false)
  }

  function deleteFreqGuest(id: number) {
    setFreqGuests(prev => prev.filter(g => g.id !== id))
  }

  function saveEditGuest() {
    if (!editingGuest) return
    setFreqGuests(prev => prev.map(g => g.id === editingGuest.id ? editingGuest : g))
    setEditingGuest(null)
  }

  function assignToTable(tableId: string, guest: FreqGuest) {
    setTables(prev => prev.map(t => {
      if (t.id !== tableId) return t
      const hs = t.hookahs ?? []
      if (hs.length >= 5) return t
      const nextId = hs.length > 0 ? Math.max(...hs.map(h => h.id)) + 1 : 1
      return {
        ...t,
        guestName: t.guestName || guest.name,
        hookahs: [...hs, { id: nextId, mix: guest.mix ?? [], strength: guest.strength, delivered: false, deliveredAt: null, timer15At: null, timer30At: null }],
      }
    }))
    setAssigningGuest(null)
    setTab('floor')
    setOpenId(tableId)
  }

  useEffect(() => {
    localStorage.setItem('gustou_guests', JSON.stringify(freqGuests))
  }, [freqGuests])

  useEffect(() => {
    if (openId) setTimeout(() => nameRef.current?.focus(), 50)
  }, [openId])

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 30% 0%, #1a1408 0%, #0b0a08 60%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '28px 8px 44px',
      fontFamily: "'Inter', sans-serif",
    }}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(32px, 6vw, 52px)',
          fontWeight: 700,
          color: '#f0e8d8',
          margin: 0,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}>GUSTOU</h1>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: '#0f0d0a', border: '1px solid #2a2418', borderRadius: 10, padding: 4 }}>
        {(['floor', 'guests', 'catalog'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '8px 16px', borderRadius: 7, border: 'none', cursor: 'pointer',
            background: tab === t ? '#1e1a12' : 'transparent',
            color: tab === t ? '#c9a84c' : '#7a6e5e',
            fontSize: 13, fontWeight: 600,
            fontFamily: "'Inter', sans-serif",
            transition: 'all 0.2s',
            boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,0.4)' : 'none',
          }}>
            {t === 'floor' ? 'Схема зала' : t === 'guests' ? 'Гости' : '📋 Каталог'}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap', justifyContent: 'center' }}>
        {(['free', 'reserved', 'active', 'delivered'] as const).map(s => {
          const labels = { free: 'Свободно', reserved: 'Бронь', active: 'Ожидает', delivered: 'Кальян отдан' }
          const cnt = tables.filter(t => tableStatus(t) === s).length
          return (
            <div key={s} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: '#161410', border: '1px solid #2a2418',
              borderRadius: 8, padding: '7px 14px',
            }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: COLOR[s].dot }} />
              <span style={{ color: '#7a6e5e', fontSize: 12 }}>{labels[s]}</span>
              <span style={{ color: '#f0e8d8', fontSize: 14, fontWeight: 600 }}>{cnt}</span>
            </div>
          )
        })}
      </div>

      {tab === 'guests' && (
        <div style={{ width: '100%', maxWidth: 520 }}>
          {/* Assigning modal */}
          {assigningGuest && (
            <div style={{ marginBottom: 16, background: '#161410', border: '1px solid #9b6dd4', borderRadius: 14, padding: '16px 20px', animation: 'fadeIn 0.2s ease' }}>
              <div style={{ color: '#c9a84c', fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
                Назначить {assigningGuest.name} на стол:
              </div>
              <div style={{ color: '#7a6e5e', fontSize: 12, marginBottom: 14 }}>
                {mixLabel(assigningGuest.mix)} · {assigningGuest.strength}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                {tables.filter(t => (t.hookahs ?? []).length < 5).map(t => (
                  <button key={t.id} onClick={() => assignToTable(t.id, assigningGuest!)} style={{
                    padding: '8px 16px', borderRadius: 8,
                    border: `1px solid ${COLOR[tableStatus(t)].border}`,
                    background: COLOR[tableStatus(t)].bg,
                    color: '#f0e8d8', fontSize: 13, fontWeight: 600,
                    cursor: 'pointer', fontFamily: "'Inter', sans-serif",
                    transition: 'all 0.15s',
                  }}>
                    {t.label}
                  </button>
                ))}
              </div>
              <button onClick={() => setAssigningGuest(null)} style={{ background: 'none', border: 'none', color: '#7a6e5e', fontSize: 12, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}>
                Отмена
              </button>
            </div>
          )}

          {/* Guest list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
            {freqGuests.length === 0 && (
              <div style={{ textAlign: 'center', color: '#3d3830', fontSize: 13, padding: '32px 0' }}>
                Постоянных гостей пока нет
              </div>
            )}
            {freqGuests.map(g => (
              <div key={g.id} style={{ background: '#161410', border: '1px solid #2a2418', borderRadius: 12, padding: '14px 16px' }}>
                {editingGuest?.id === g.id ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <input value={editingGuest.name} onChange={e => setEditingGuest({ ...editingGuest, name: e.target.value })} placeholder="Имя" style={inputStyle} />
                    <span style={{ ...labelStyle, display: 'block' }}>Состав микса</span>
                    <MixEditor mix={editingGuest.mix ?? [{ name: '', percent: 100 }]} onChange={m => setEditingGuest({ ...editingGuest, mix: m })} />
                    <div style={{ display: 'flex', gap: 6 }}>
                      {(['Лёгкая', 'Средняя', 'Крепкая'] as Strength[]).map(s => {
                        const sc = STRENGTH_COLOR[s]
                        const active = editingGuest.strength === s
                        return (
                        <button key={s} onClick={() => setEditingGuest({ ...editingGuest, strength: s })} style={{
                          flex: 1, padding: '6px 0', borderRadius: 6,
                          border: `1px solid ${active ? sc.border : '#2a2418'}`,
                          background: active ? sc.bg : 'transparent',
                          color: active ? sc.color : '#7a6e5e',
                          fontSize: 11, cursor: 'pointer', fontFamily: "'Inter', sans-serif",
                          fontWeight: active ? 700 : 400,
                          transition: 'all 0.15s',
                        }}>{s}</button>
                      )})}
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={saveEditGuest} style={{ flex: 1, padding: '8px 0', borderRadius: 7, border: 'none', background: '#c9a84c', color: '#0b0a08', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}>Сохранить</button>
                      <button onClick={() => setEditingGuest(null)} style={{ flex: 1, padding: '8px 0', borderRadius: 7, border: '1px solid #2a2418', background: 'transparent', color: '#7a6e5e', fontSize: 12, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}>Отмена</button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                      <span style={{ fontFamily: "'Playfair Display', serif", color: '#f0e8d8', fontSize: 16, fontWeight: 600 }}>{g.name}</span>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button onClick={() => setEditingGuest(g)} style={{ background: 'none', border: 'none', color: '#7a6e5e', fontSize: 12, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}>✎</button>
                        <button onClick={() => deleteFreqGuest(g.id)} style={{ background: 'none', border: 'none', color: '#4a2020', fontSize: 14, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}>×</button>
                      </div>
                    </div>
                    <div style={{ color: '#7a6e5e', fontSize: 12, marginBottom: 10 }}>
                      {mixLabel(g.mix)} · <span style={{ color: STRENGTH_COLOR[g.strength].color }}>{g.strength}</span>
                    </div>
                    <button onClick={() => setAssigningGuest(g)} style={{
                      width: '100%', padding: '8px 0', borderRadius: 7, border: '1px solid #3a3020',
                      background: 'transparent', color: '#c9a84c', fontSize: 12, fontWeight: 600,
                      cursor: 'pointer', fontFamily: "'Inter', sans-serif", transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.08)'; e.currentTarget.style.borderColor = '#c9a84c' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#3a3020' }}
                    >
                      Назначить на стол
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Add guest */}
          {showAddForm ? (
            <div style={{ background: '#161410', border: '1px solid #2a2418', borderRadius: 12, padding: '14px 16px', animation: 'fadeIn 0.2s ease' }}>
              <div style={{ color: '#c9a84c', fontSize: 12, letterSpacing: '0.1em', fontWeight: 600, marginBottom: 10 }}>НОВЫЙ ГОСТЬ</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <input value={newGuest.name} onChange={e => setNewGuest({ ...newGuest, name: e.target.value })} placeholder="Имя гостя" style={inputStyle} />
                <span style={{ ...labelStyle, display: 'block' }}>Состав микса</span>
                <MixEditor mix={newGuest.mix} onChange={m => setNewGuest({ ...newGuest, mix: m })} />
                <div style={{ display: 'flex', gap: 6 }}>
                  {(['Лёгкая', 'Средняя', 'Крепкая'] as Strength[]).map(s => {
                    const sc = STRENGTH_COLOR[s]
                    const active = newGuest.strength === s
                    return (
                    <button key={s} onClick={() => setNewGuest({ ...newGuest, strength: s })} style={{
                      flex: 1, padding: '6px 0', borderRadius: 6,
                      border: `1px solid ${active ? sc.border : '#2a2418'}`,
                      background: active ? sc.bg : 'transparent',
                      color: active ? sc.color : '#7a6e5e',
                      fontSize: 11, cursor: 'pointer', fontFamily: "'Inter', sans-serif",
                      fontWeight: active ? 700 : 400,
                      transition: 'all 0.15s',
                    }}>{s}</button>
                  )})}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={addFreqGuest} style={{ flex: 1, padding: '9px 0', borderRadius: 7, border: 'none', background: '#c9a84c', color: '#0b0a08', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}>Добавить</button>
                  <button onClick={() => setShowAddForm(false)} style={{ flex: 1, padding: '9px 0', borderRadius: 7, border: '1px solid #2a2418', background: 'transparent', color: '#7a6e5e', fontSize: 13, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}>Отмена</button>
                </div>
              </div>
            </div>
          ) : (
            <button onClick={() => setShowAddForm(true)} style={{
              width: '100%', padding: '11px 0', borderRadius: 9,
              border: '1px dashed #3a3020', background: 'transparent',
              color: '#c9a84c', fontSize: 13, fontWeight: 500,
              cursor: 'pointer', fontFamily: "'Inter', sans-serif", transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.06)'; e.currentTarget.style.borderColor = '#c9a84c' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#3a3020' }}
            >
              + Добавить постоянного гостя
            </button>
          )}
        </div>
      )}

      {tab === 'catalog' && (
        <div style={{ width: '100%', maxWidth: 560 }}>
          {/* Brand row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
            {BRANDS.map(b => (
              <button key={b} onClick={() => { setCatalogBrand(b); setCatalogSearch('') }} style={{
                padding: '5px 12px', borderRadius: 20, cursor: 'pointer',
                border: `1px solid ${catalogBrand === b ? '#c9a84c' : '#2a2418'}`,
                background: catalogBrand === b ? 'rgba(201,168,76,0.12)' : 'transparent',
                color: catalogBrand === b ? '#c9a84c' : '#5a5040',
                fontSize: 12, fontWeight: 600, fontFamily: "'Inter', sans-serif",
                transition: 'all 0.15s',
              }}>{b}</button>
            ))}
          </div>

          {/* Search */}
          <input
            value={catalogSearch}
            onChange={e => setCatalogSearch(e.target.value)}
            placeholder="Поиск по вкусу…"
            style={{ ...inputStyle, marginBottom: 14, fontSize: 13 }}
          />

          {/* Flavor list */}
          {(() => {
            const flavors = (CATALOG[catalogBrand] ?? [])
              .filter(f => !catalogSearch || f.name.toLowerCase().includes(catalogSearch.toLowerCase()))
              .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
            return (
              <div style={{ marginBottom: 24 }}>
                <div style={{ color: '#7a6e5e', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
                  {catalogBrand} — {flavors.length} вкусов
                  <span style={{ color: '#3d3830', marginLeft: 8, fontSize: 10 }}>рейтинги: htreviews.org</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {flavors.map((f, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      background: '#161410', border: '1px solid #2a2418',
                      borderRadius: 9, padding: '10px 14px',
                    }}>
                      <div>
                        <div style={{ color: '#f0e8d8', fontSize: 14, fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>{f.name}</div>
                        {f.line && <div style={{ color: '#5a5040', fontSize: 11, marginTop: 2 }}>{f.line}</div>}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        {f.rating !== undefined && (
                          <div style={{
                            display: 'flex', alignItems: 'center', gap: 4,
                            background: f.rating >= 4.7 ? 'rgba(74,158,106,0.15)' : f.rating >= 4.4 ? 'rgba(201,168,76,0.12)' : 'rgba(90,80,64,0.15)',
                            border: `1px solid ${f.rating >= 4.7 ? '#4a9e6a' : f.rating >= 4.4 ? '#c9a84c' : '#3a3020'}`,
                            borderRadius: 6, padding: '3px 8px',
                          }}>
                            <span style={{ fontSize: 11, color: '#f0d080' }}>★</span>
                            <span style={{ fontSize: 12, fontWeight: 700, color: f.rating >= 4.7 ? '#4a9e6a' : f.rating >= 4.4 ? '#c9a84c' : '#7a6e5e' }}>
                              {f.rating.toFixed(1)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {flavors.length === 0 && (
                    <div style={{ textAlign: 'center', color: '#3d3830', padding: '24px 0', fontSize: 13 }}>Ничего не найдено</div>
                  )}
                </div>
              </div>
            )
          })()}

          {/* Mix Recipes */}
          <div>
            <div style={{ color: '#7a6e5e', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>
              Готовые рецепты миксов
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {MIX_RECIPES.map((recipe, i) => (
                <div key={i} style={{
                  background: '#161410', border: '1px solid #2a2418',
                  borderRadius: 12, padding: '14px 16px',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                    <div>
                      <div style={{ color: '#c9a84c', fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 600 }}>{recipe.name}</div>
                      <div style={{ color: '#5a5040', fontSize: 11, marginTop: 2 }}>{recipe.desc}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 10 }}>
                    {recipe.components.map((c, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: `${c.percent}%`, maxWidth: '100%', height: 4, background: `rgba(201,168,76,${0.3 + j * 0.2})`, borderRadius: 2, transition: 'width 0.3s' }} />
                        <span style={{ color: '#7a6e5e', fontSize: 11, whiteSpace: 'nowrap' }}>
                          <span style={{ color: '#c9a84c', fontWeight: 600 }}>{c.percent}%</span> {c.brand} — {c.flavor}
                        </span>
                      </div>
                    ))}
                  </div>
                  {openId && (
                    <button
                      onClick={() => {
                        const tableData = tables.find(t => t.id === openId)
                        if (!tableData || (tableData.hookahs ?? []).length >= 5) return
                        setTables(prev => prev.map(t => {
                          if (t.id !== openId) return t
                          const hs = t.hookahs ?? []
                          const nextId = hs.length > 0 ? Math.max(...hs.map(h => h.id)) + 1 : 1
                          return {
                            ...t,
                            hookahs: [...hs, {
                              id: nextId,
                              mix: recipe.components.map(c => ({ brand: c.brand, name: c.flavor, percent: c.percent })),
                              strength: 'Средняя',
                              delivered: false, deliveredAt: null, timer15At: null, timer30At: null,
                            }],
                          }
                        }))
                        setTab('floor')
                      }}
                      style={{
                        width: '100%', padding: '8px 0', borderRadius: 7,
                        border: '1px solid #3a3020', background: 'transparent',
                        color: '#c9a84c', fontSize: 12, fontWeight: 600,
                        cursor: 'pointer', fontFamily: "'Inter', sans-serif", transition: 'all 0.15s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.08)'; e.currentTarget.style.borderColor = '#c9a84c' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#3a3020' }}
                    >
                      → Добавить к столу {tables.find(t => t.id === openId)?.label}
                    </button>
                  )}
                  {!openId && (
                    <div style={{ color: '#3d3830', fontSize: 11, textAlign: 'center' }}>Выберите стол чтобы добавить микс</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'floor' && <div style={{ position: 'relative', width: '100%', maxWidth: 720 }}>
        <div style={{
          position: 'relative', width: '100%', aspectRatio: '520 / 470',
          background: '#0f0d0a', border: '2px solid #2a2418',
          borderRadius: 16, overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(201,168,76,0.03) 40px),
              repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(201,168,76,0.03) 40px)
            `,
          }} />

          <svg viewBox="0 0 500 460" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
            {tables.map(t => {
              const status = tableStatus(t)
              const c = COLOR[status]
              const isOpen = openId === t.id
              const hookahs = t.hookahs ?? []
              // Per-hookah remaining times
              const rem15s = hookahs.map(h => h.timer15At ? (h.timer15At + 15 * 60000) - now : null)
              const rem30s = hookahs.map(h => h.timer30At ? (h.timer30At + 30 * 60000) - now : null)

              // Active 15-min timers still running
              const active15 = rem15s.filter(r => r !== null && r > 0) as number[]
              // Active 30-min timers still running
              const active30 = rem30s.filter(r => r !== null && r > 0) as number[]
              // Any expired
              const hasExpiredTimer = rem15s.some(r => r !== null && r <= 0) || rem30s.some(r => r !== null && r <= 0)
              const hasActiveTimer = active15.length > 0 || active30.length > 0

              // What to show at bottom of table: 15 min first, then 30 min
              const tableTimerRemaining = active15.length > 0
                ? Math.min(...active15)
                : active30.length > 0
                ? Math.min(...active30)
                : null
              const tableTimerLabel = active15.length > 0 ? '15м' : active30.length > 0 ? '30м' : null
              const hookahCount = hookahs.length

              const reserveTime = t.reserved && t.reservedTime ? t.reservedTime : null

              const fill = c.bg
              const stroke = c.border
              const sw = isOpen ? 2.5 : 1.5

              const isRoom = t.id === 'room'

              if (t.shape === 'circle') {
                const cx = t.x + t.w / 2, cy = t.y + t.h / 2, r = t.w / 2
                const hasTimer = tableTimerRemaining !== null || hasExpiredTimer
                return (
                  <g key={t.id} onClick={() => setOpenId(t.id === openId ? null : t.id)} style={{ cursor: 'pointer' }}>
                    <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={sw} style={{ transition: 'all 0.2s' }} />
                    <text x={cx} y={cy - (hasTimer ? 10 : 0)} textAnchor="middle" dominantBaseline="central" fill="#f0e8d8" fontSize={20} fontFamily="Inter" fontWeight={600} style={{ pointerEvents: 'none' }}>{t.label}</text>
                    {hookahCount > 1 && <text x={cx} y={cy + (hasTimer ? -2 : 15)} textAnchor="middle" fill="#c9a84c" fontSize={11} fontFamily="Inter" fontWeight={600} style={{ pointerEvents: 'none' }}>×{hookahCount}</text>}
                    {tableTimerRemaining !== null && (
                      <text x={cx} y={cy + r - 9} textAnchor="middle" fill={tableTimerRemaining <= 0 ? '#e05252' : '#4a9e6a'} fontSize={12} fontFamily="Inter" fontWeight={700} style={{ pointerEvents: 'none' }}>
                        {fmtCountdown(tableTimerRemaining)}
                      </text>
                    )}
                    {hasExpiredTimer && !hasActiveTimer && (
                      <text x={cx} y={cy + r - 9} textAnchor="middle" fill="#e05252" fontSize={12} fontFamily="Inter" fontWeight={700} style={{ pointerEvents: 'none' }}>⚠ время!</text>
                    )}
                    {reserveTime && tableTimerRemaining === null && !hasExpiredTimer && (
                      <text x={cx} y={cy + r - 9} textAnchor="middle" fill="#9b6dd4" fontSize={12} fontFamily="Inter" fontWeight={700} style={{ pointerEvents: 'none' }}>{reserveTime}</text>
                    )}
                    <circle cx={cx + r * 0.6} cy={cy - r * 0.6} r={4} fill={c.dot} style={{ transition: 'all 0.2s', pointerEvents: 'none' }} />
                    {hasExpiredTimer && <circle cx={cx - r * 0.6} cy={cy - r * 0.6} r={5} fill="#e05252" style={{ pointerEvents: 'none' }} />}
                    {hasActiveTimer && !hasExpiredTimer && <circle cx={cx - r * 0.6} cy={cy - r * 0.6} r={5} fill="#4a9e6a" style={{ pointerEvents: 'none' }} />}
                  </g>
                )
              }

              const rx = t.id === 'room' ? 10 : t.shape === 'wide' ? 20 : 14
              const fontSize = isRoom ? 12 : t.id === 'vip' ? 15 : 21
              const textTransform = isRoom ? `rotate(-90,${t.x + t.w / 2},${t.y + t.h / 2})` : undefined

              const hasTimer = tableTimerRemaining !== null || (hasExpiredTimer && !hasActiveTimer)
              const labelOffsetY = isRoom ? 0 : hasTimer ? -8 : (hookahCount > 1 ? -7 : 0)
              return (
                <g key={t.id} onClick={() => setOpenId(t.id === openId ? null : t.id)} style={{ cursor: 'pointer' }}>
                  <rect x={t.x} y={t.y} width={t.w} height={t.h} rx={rx} fill={fill} stroke={stroke} strokeWidth={sw} style={{ transition: 'all 0.2s' }} />
                  <text x={t.x + t.w / 2} y={t.y + t.h / 2 + labelOffsetY} textAnchor="middle" dominantBaseline="central" fill="#f0e8d8" fontSize={fontSize} fontFamily="Inter" fontWeight={600} letterSpacing={t.id === 'vip' ? '0.1em' : undefined} transform={textTransform} style={{ pointerEvents: 'none' }}>{t.label}</text>
                  {hookahCount > 1 && !isRoom && <text x={t.x + t.w / 2} y={t.y + t.h / 2 + labelOffsetY + 13} textAnchor="middle" fill="#c9a84c" fontSize={12} fontFamily="Inter" fontWeight={600} style={{ pointerEvents: 'none' }}>×{hookahCount}</text>}
                  {tableTimerRemaining !== null && !isRoom && (
                    <text x={t.x + t.w / 2} y={t.y + t.h - 8} textAnchor="middle" fill={tableTimerRemaining <= 60000 ? '#e05252' : '#4a9e6a'} fontSize={11} fontFamily="Inter" fontWeight={700} style={{ pointerEvents: 'none' }}>
                      {fmtCountdown(tableTimerRemaining)}
                    </text>
                  )}
                  {hasExpiredTimer && !hasActiveTimer && !isRoom && (
                    <text x={t.x + t.w / 2} y={t.y + t.h - 8} textAnchor="middle" fill="#e05252" fontSize={11} fontFamily="Inter" fontWeight={700} style={{ pointerEvents: 'none' }}>⚠ время!</text>
                  )}
                  {reserveTime && !isRoom && tableTimerRemaining === null && !hasExpiredTimer && (
                    <text x={t.x + t.w / 2} y={t.y + t.h - 8} textAnchor="middle" fill="#9b6dd4" fontSize={12} fontFamily="Inter" fontWeight={700} style={{ pointerEvents: 'none' }}>{reserveTime}</text>
                  )}
                  <circle cx={t.x + t.w - 11} cy={t.y + 11} r={4} fill={c.dot} style={{ transition: 'all 0.2s' }} />
                  {hasExpiredTimer && <circle cx={t.x + 11} cy={t.y + 11} r={5} fill="#e05252" />}
                  {hasActiveTimer && !hasExpiredTimer && <circle cx={t.x + 11} cy={t.y + 11} r={5} fill="#4a9e6a" />}
                </g>
              )
            })}
          </svg>
        </div>

        {openTable && (() => {
          const t = openTable
          return (
            <div style={{
              marginTop: 16,
              background: '#161410',
              border: '1px solid #2a2418',
              borderRadius: 14,
              padding: '20px 20px 16px',
              animation: 'fadeIn 0.2s ease',
            }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ fontFamily: "'Playfair Display', serif", color: '#c9a84c', fontSize: 18, fontWeight: 600 }}>
                  Стол {t.label}
                </span>
                <button onClick={() => setOpenId(null)} style={{ background: 'none', border: 'none', color: '#7a6e5e', fontSize: 20, cursor: 'pointer', lineHeight: 1, padding: 0 }}>×</button>
              </div>

              {/* Guest name */}
              <label style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 16 }}>
                <span style={labelStyle}>Имя гостя</span>
                <input
                  ref={nameRef}
                  value={t.guestName}
                  onChange={e => updateTable(t.id, { guestName: e.target.value })}
                  placeholder="Введите имя…"
                  style={inputStyle}
                />
              </label>

              {/* Hookahs list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 14 }}>
                {(t.hookahs ?? []).map((h, idx) => {
                  const r15 = h.timer15At ? (h.timer15At + 15 * 60000) - now : null
                  const r30 = h.timer30At ? (h.timer30At + 30 * 60000) - now : null

                  return (
                    <div key={h.id} style={{
                      background: '#0f0d0a',
                      border: `1px solid ${h.delivered ? '#2a3d30' : '#2a2418'}`,
                      borderRadius: 10,
                      padding: '12px 12px 10px',
                    }}>
                      {/* Hookah header */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <span style={{ color: '#c9a84c', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em' }}>
                          КАЛЬЯН {idx + 1}
                        </span>
                        <button
                          onClick={() => removeHookah(t.id, h.id)}
                          style={{ background: 'none', border: 'none', color: '#4a3030', fontSize: 16, cursor: 'pointer', lineHeight: 1, padding: 0, transition: 'color 0.15s' }}
                          onMouseEnter={e => (e.currentTarget.style.color = '#b04040')}
                          onMouseLeave={e => (e.currentTarget.style.color = '#4a3030')}
                        >×</button>
                      </div>

                      {/* Mix */}
                      <div style={{ marginBottom: 8 }}>
                        <span style={{ ...labelStyle, display: 'block', marginBottom: 6 }}>Состав микса</span>
                        <MixEditor mix={h.mix ?? [{ name: '', percent: 100 }]} onChange={m => updateHookah(t.id, h.id, { mix: m })} />
                      </div>

                      {/* Strength */}
                      <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                        {(['Лёгкая', 'Средняя', 'Крепкая'] as Strength[]).map(s => {
                          const sc = STRENGTH_COLOR[s]
                          const active = h.strength === s
                          return (
                          <button
                            key={s}
                            onClick={() => updateHookah(t.id, h.id, { strength: s })}
                            style={{
                              flex: 1,
                              padding: '6px 0',
                              borderRadius: 6,
                              border: `1px solid ${active ? sc.border : '#2a2418'}`,
                              background: active ? sc.bg : 'transparent',
                              color: active ? sc.color : '#7a6e5e',
                              fontSize: 11,
                              fontWeight: active ? 700 : 400,
                              cursor: 'pointer',
                              fontFamily: "'Inter', sans-serif",
                              transition: 'all 0.15s',
                            }}
                          >{s}</button>
                        )})}
                      </div>

                      {/* Deliver button */}
                      <button
                        onClick={() => { const now2 = Date.now(); updateHookah(t.id, h.id, { delivered: true, deliveredAt: now2, timer15At: now2, timer30At: now2 }) }}
                        disabled={h.delivered}
                        style={{
                          width: '100%',
                          padding: '8px 0',
                          borderRadius: 7,
                          border: 'none',
                          background: h.delivered ? 'rgba(74,158,106,0.15)' : '#c9a84c',
                          color: h.delivered ? '#4a9e6a' : '#0b0a08',
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: h.delivered ? 'default' : 'pointer',
                          fontFamily: "'Inter', sans-serif",
                          marginBottom: 8,
                          transition: 'all 0.2s',
                        }}
                      >
                        {h.delivered ? '✓ Кальян отдан' : 'Кальян отдан'}
                      </button>

                      {/* Timers */}
                      <div style={{ display: 'flex', gap: 6 }}>
                        {([15, 30] as const).map(min => {
                          const remaining = min === 15 ? r15 : r30
                          const isActive = remaining !== null
                          const expired = remaining !== null && remaining <= 0
                          return (
                            <button
                              key={min}
                              onClick={() => updateHookah(t.id, h.id, min === 15 ? { timer15At: Date.now() } : { timer30At: Date.now() })}
                              style={{
                                flex: 1,
                                padding: '7px 0',
                                borderRadius: 6,
                                border: `1px solid ${expired ? '#e05252' : isActive ? '#4a9e6a' : '#2a2418'}`,
                                background: expired ? 'rgba(224,82,82,0.1)' : isActive ? 'rgba(74,158,106,0.1)' : 'transparent',
                                color: expired ? '#e05252' : isActive ? '#4a9e6a' : '#7a6e5e',
                                fontSize: 12,
                                fontWeight: 600,
                                cursor: 'pointer',
                                fontFamily: "'Inter', sans-serif",
                                transition: 'all 0.2s',
                              }}
                            >
                              {isActive && !expired ? fmtCountdown(remaining!) : expired ? `${min} мин — !` : `${min} мин`}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Add hookah button */}
              {(t.hookahs ?? []).length < 5 && (
                <button
                  onClick={() => addHookah(t.id)}
                  style={{
                    width: '100%',
                    padding: '10px 0',
                    borderRadius: 9,
                    border: '1px dashed #3a3020',
                    background: 'transparent',
                    color: '#c9a84c',
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontFamily: "'Inter', sans-serif",
                    marginBottom: 10,
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.06)'; e.currentTarget.style.borderColor = '#c9a84c' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#3a3020' }}
                >
                  + Добавить кальян {(t.hookahs ?? []).length > 0 ? `(${(t.hookahs ?? []).length}/5)` : ''}
                </button>
              )}

              {/* Reserve block */}
              <div style={{ marginBottom: 8 }}>
                {(t.reserved ?? false) ? (
                  <div style={{ background: 'rgba(155,109,212,0.06)', border: '1px solid #9b6dd4', borderRadius: 8, padding: '10px 12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ color: '#9b6dd4', fontSize: 12, fontWeight: 600 }}>✓ Забронировано</span>
                      <button onClick={() => updateTable(t.id, { reserved: false, reservedTime: '' })} style={{ background: 'none', border: 'none', color: '#7a6e5e', fontSize: 11, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}>снять бронь</button>
                    </div>
                    <input
                      type="time"
                      value={t.reservedTime}
                      onChange={e => updateTable(t.id, { reservedTime: e.target.value })}
                      style={{ ...inputStyle, fontSize: 22, fontWeight: 700, textAlign: 'center', color: '#9b6dd4', padding: '8px 12px', letterSpacing: '0.05em' }}
                    />
                  </div>
                ) : (
                  <button
                    onClick={() => updateTable(t.id, { reserved: true, reservedTime: '' })}
                    style={{
                      width: '100%', padding: '9px 0', borderRadius: 8,
                      border: '1px solid #3a2a50', background: 'transparent',
                      color: '#6a5a8a', fontSize: 13, fontWeight: 500,
                      cursor: 'pointer', fontFamily: "'Inter', sans-serif", transition: 'all 0.2s',
                    }}
                  >Забронировать</button>
                )}
              </div>

              {/* Close table */}
              <button
                onClick={() => closeTable(t.id)}
                style={{
                  width: '100%',
                  padding: '9px 0',
                  borderRadius: 8,
                  border: '1px solid #4a2020',
                  background: 'rgba(176,64,64,0.08)',
                  color: '#b04040',
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                  transition: 'all 0.2s',
                }}
              >
                Закрыть стол
              </button>
            </div>
          )
        })()}
      </div>}

      <style>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(6px) } to { opacity:1; transform:none } }
        g[style*="pointer"]:hover rect, g[style*="pointer"]:hover circle { filter: brightness(1.25); }
        input::placeholder { color: #3d3830; }
        input:focus { outline: none; border-color: #c9a84c !important; }
      `}</style>
    </div>
  )
}

const labelStyle: React.CSSProperties = {
  color: '#7a6e5e',
  fontSize: 11,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
}

const inputStyle: React.CSSProperties = {
  background: '#161410',
  border: '1px solid #2a2418',
  borderRadius: 8,
  color: '#f0e8d8',
  fontSize: 14,
  padding: '9px 12px',
  fontFamily: "'Inter', sans-serif",
  transition: 'border-color 0.15s',
  width: '100%',
  boxSizing: 'border-box',
}
