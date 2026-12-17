import { useMemo } from 'react'
import katex from 'katex'

interface MathTextProps {
  text: string
  className?: string
  block?: boolean
}

interface Token {
  type: 'text' | 'inline' | 'display'
  value: string
}

function tokenizeMath(input: string): Token[] {
  const tokens: Token[] = []
  let i = 0
  let textBuf = ''

  const flushText = () => {
    if (textBuf.length > 0) {
      tokens.push({ type: 'text', value: textBuf })
      textBuf = ''
    }
  }

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuf += '$'
      i += 2
      continue
    }

    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2)
      if (end !== -1) {
        flushText()
        tokens.push({ type: 'display', value: input.slice(i + 2, end).trim() })
        i = end + 2
        continue
      }
    }

    if (input[i] === '$') {
      // Find matching unescaped single $
      let end = i + 1
      let found = -1
      while (end < input.length) {
        if (input[end] === '\\' && input[end + 1] === '$') {
          end += 2
          continue
        }
        if (input[end] === '$') {
          found = end
          break
        }
        end++
      }
      if (found !== -1 && found > i + 1) {
        flushText()
        tokens.push({ type: 'inline', value: input.slice(i + 1, found).trim() })
        i = found + 1
        continue
      }
    }

    textBuf += input[i]
    i++
  }

  flushText()
  return tokens
}

export function MathText({ text, className = '', block = false }: MathTextProps) {
  const rendered = useMemo(() => {
    const tokens = tokenizeMath(text)
    return tokens.map((tok, idx) => {
      if (tok.type === 'text') {
        return <span key={idx}>{tok.value}</span>
      }
      const html = katex.renderToString(tok.value, {
        displayMode: tok.type === 'display',
        throwOnError: false,
        strict: false,
      })
      if (tok.type === 'display') {
        return (
          <span
            key={idx}
            className="block my-2 max-w-full overflow-x-auto py-1"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )
      }
      return (
        <span
          key={idx}
          className="inline-block align-baseline mx-[1px]"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )
    })
  }, [text])

  if (block) {
    return <div className={`leading-relaxed ${className}`}>{rendered}</div>
  }
  return <span className={`leading-relaxed ${className}`}>{rendered}</span>
}
