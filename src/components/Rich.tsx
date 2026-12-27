import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import type { Block } from '../content/types.ts'
import { splitRefs } from '../lib/grammar.ts'

type TableBlock = Extract<Block, { type: 'table' }>

/** Umbruch nach „/" erlauben (ellos/ellas/ustedes), aber nicht nach führendem Bindestrich (-ar, -é) */
function breakAtSlash(text: string) {
  return text.split('/').map((piece, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <>
          /<wbr />
        </>
      )}
      {piece.replace(/(^|[\s(·,])-(?=\p{L})/gu, '$1\u2011')}
    </Fragment>
  ))
}

/** *kursiv* ist Spanisch; nur wenige deutsche Vergleiche (*der Tisch* → *la mesa*) stehen auch so da und beginnen damit: */
const GERMAN = /^(der|die|das|ich|seit|Danke|I am)\b/i

/** „Einheit 7.4“ → Link zur Einheit */
const withLinks = (text: string) =>
  splitRefs(text).map((p, i) =>
    p.unit ? (
      <Link key={i} to={`/unit/${p.unit.id}`}>
        {p.text}
      </Link>
    ) : (
      <Fragment key={i}>{breakAtSlash(p.text)}</Fragment>
    ),
  )

/** Inline-Formatierung: **fett**, *kursiv* (Spanisch), ~~falsch~~. `links`: Verweise auf Einheiten anklickbar */
export function Rich({ text, links = false }: { text: string; links?: boolean }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|~~[^~]+~~)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{breakAtSlash(part.slice(2, -2))}</strong>
        if (part.startsWith('~~') && part.endsWith('~~')) return <del key={i}>{breakAtSlash(part.slice(2, -2))}</del>
        if (part.length > 2 && part.startsWith('*') && part.endsWith('*'))
          return (
            <em key={i} lang={GERMAN.test(part.slice(1)) ? undefined : 'es'}>
              {breakAtSlash(part.slice(1, -1))}
            </em>
          )
        return <Fragment key={i}>{links ? withLinks(part) : breakAtSlash(part)}</Fragment>
      })}
    </>
  )
}

/** Formentabelle: Personen links (oder „yo“ im Kopf). Die übrigen Zellen ohne *…* sind dann spanische Formen. */
const isForms = (b: TableBlock) => b.head.includes('yo') || ['yo', 'tú'].includes(b.rows[0]?.[0])
const hasItalic = (text: string) => text.replaceAll('**', '').includes('*')
const plain = (text: string) => text.replace(/[*~]/g, '')
const longestWord = (cells: string[]) => Math.max(...plain(cells.join(' ')).split(/[\s/]+/).map((w) => w.length))
/** Die längsten Wörter aller Spalten passen am Handy nicht nebeneinander → dort jede Zeile als kleiner Block */
const isWide = (b: TableBlock) => b.head.reduce((sum, h, i) => sum + longestWord([h, ...b.rows.map((r) => r[i])]), 0) > 42

function Table({ block }: { block: TableBlock }) {
  const forms = isForms(block)
  return (
    <div className="table-wrap">
      <table className={forms ? 'forms' : isWide(block) ? 'stack' : undefined}>
        {block.caption && (
          <caption>
            <Rich text={block.caption} />
          </caption>
        )}
        <thead>
          <tr>
            {block.head.map((cell, i) => (
              <th key={i}>
                <Rich text={cell} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} data-label={plain(block.head[j])} lang={forms && j > 0 && !hasItalic(cell) ? 'es' : undefined}>
                  <Rich text={cell} links />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return (
        <p>
          <Rich text={block.text} links />
        </p>
      )
    case 'table':
      return <Table block={block} />
    case 'list':
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>
              <Rich text={item} links />
            </li>
          ))}
        </ul>
      )
    case 'checklist':
      return (
        <ol className="ruled numbered">
          {block.items.map((item, i) => (
            <li key={i}>
              <Rich text={item} links />
            </li>
          ))}
        </ol>
      )
    case 'tip':
      return (
        <div className="callout callout-tip">
          <span className="sr-only">Tipp: </span>
          <Rich text={block.text} links />
        </div>
      )
    case 'warning':
      return (
        <div className="callout callout-warning">
          <span className="sr-only">Achtung: </span>
          <Rich text={block.text} links />
        </div>
      )
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </>
  )
}
