import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import katex from 'katex'

const ROOT = path.resolve(import.meta.dirname, '..')
const DATA_DIR = path.join(ROOT, 'src', 'data')

const EMOJI_RE = /\p{Extended_Pictographic}/u
const RAW_LATEX_RE = /\\(?:frac|sqrt|vec|theta|alpha|beta|gamma|mu|sigma|epsilon|omega|tau|eta|Delta|Sigma|cdot|times|approx|le|ge|text|mathrm|mathbf)\b/

function extractMathAndProse(str) {
  const mathExprs = []
  const proseParts = []
  let i = 0
  let buf = ''

  while (i < str.length) {
    if (str[i] === '\\' && str[i + 1] === '$') {
      buf += '$'
      i += 2
      continue
    }
    if (str[i] === '$' && str[i + 1] === '$') {
      const end = str.indexOf('$$', i + 2)
      if (end !== -1) {
        proseParts.push(buf)
        buf = ''
        mathExprs.push({ expr: str.slice(i + 2, end).trim(), displayMode: true })
        i = end + 2
        continue
      }
    }
    if (str[i] === '$') {
      let end = i + 1
      let found = -1
      while (end < str.length) {
        if (str[end] === '\\' && str[end + 1] === '$') {
          end += 2
          continue
        }
        if (str[end] === '$') {
          found = end
          break
        }
        end++
      }
      if (found !== -1 && found > i + 1) {
        proseParts.push(buf)
        buf = ''
        mathExprs.push({ expr: str.slice(i + 1, found).trim(), displayMode: false })
        i = found + 1
        continue
      }
    }
    buf += str[i]
    i++
  }
  proseParts.push(buf)
  return { mathExprs, proseParts }
}

function walkStrings(obj, pathPrefix, cb) {
  if (typeof obj === 'string') {
    cb(obj, pathPrefix)
  } else if (Array.isArray(obj)) {
    obj.forEach((item, idx) => walkStrings(item, `${pathPrefix}[${idx}]`, cb))
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      walkStrings(v, `${pathPrefix}.${k}`, cb)
    }
  }
}

async function main() {
  const unitFiles = fs
    .readdirSync(DATA_DIR)
    .filter((f) => /^unit\d+\.ts$/.test(f))
    .sort()

  if (unitFiles.length === 0) {
    console.log('validate-curriculum: no unit*.ts files in src/data/ yet (stub mode OK).')
    return
  }

  const errors = []
  let totalMinutes = 0
  let totalReviewCards = 0
  let totalCoreQuestions = 0
  let totalRedemptionQuestions = 0

  for (const file of unitFiles) {
    const mod = await import(pathToFileURL(path.join(DATA_DIR, file)).href)
    const unit = mod.default ?? Object.values(mod).find((v) => v && typeof v === 'object' && 'subtopics' in v)

    if (!unit) {
      errors.push(`${file}: could not find exported UnitData object`)
      continue
    }

    totalMinutes += unit.estimatedMinutes ?? 0
    totalReviewCards += unit.reviewCards?.length ?? 0
    totalCoreQuestions += unit.questions?.length ?? 0
    totalRedemptionQuestions += unit.redemptionQuestions?.length ?? 0

    // 1. Walk all strings for KaTeX, raw LaTeX outside $...$, and emojis
    walkStrings(unit, file, (str, loc) => {
      if (EMOJI_RE.test(str)) {
        errors.push(`${loc}: contains disallowed emoji: ${JSON.stringify(str)}`)
      }
      const { mathExprs, proseParts } = extractMathAndProse(str)
      for (const { expr, displayMode } of mathExprs) {
        try {
          katex.renderToString(expr, { displayMode, throwOnError: true, strict: false })
        } catch (err) {
          errors.push(`${loc}: KaTeX error in "${expr}": ${err.message}`)
        }
      }
      for (const prose of proseParts) {
        if (RAW_LATEX_RE.test(prose)) {
          errors.push(`${loc}: raw unescaped LaTeX command outside $...$: ${JSON.stringify(prose)}`)
        }
      }
    })

    // 2. Check MC distractors and subtopic redemption coverage
    const allQuestions = [...(unit.questions ?? []), ...(unit.redemptionQuestions ?? [])]
    for (const q of allQuestions) {
      if (q.type === 'multiple-choice') {
        for (let idx = 0; idx < 4; idx++) {
          if (idx === q.correctIndex) continue
          const diag = q.distractorDiagnostics?.[idx]
          if (!diag || typeof diag !== 'string' || diag.trim().length < 5) {
            errors.push(`${file} (${q.id}): missing distractorDiagnostic for wrong index ${idx}`)
          }
        }
      }
    }

    for (const st of unit.subtopics ?? []) {
      const redempCount = (unit.redemptionQuestions ?? []).filter((rq) => rq.subtopicId === st.id).length
      if (redempCount < 1) {
        errors.push(`${file} (subtopic ${st.id}): must have >= 1 redemption question (found ${redempCount})`)
      }
    }
  }

  console.log(
    `Validated ${unitFiles.length} units: ${totalReviewCards} review cards, ${totalCoreQuestions} core questions, ${totalRedemptionQuestions} redemption questions (~${totalMinutes} min).`
  )

  if (unitFiles.length >= 5 && (totalMinutes < 75 || totalMinutes > 135)) {
    errors.push(`Total estimatedMinutes (${totalMinutes}) outside 1.5–2 hr target window (75–135 min).`)
  }

  if (errors.length > 0) {
    console.error(`\nFound ${errors.length} validation error(s):`)
    for (const e of errors) console.error(`  - ${e}`)
    process.exit(1)
  }

  console.log('All curriculum checks passed!')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
