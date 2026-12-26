/**
 * CodeBlock
 * A highlighted block of code with line numbers and a copy button.
 *
 * Level: component
 *
 * When to use:
 * - Fix instructions or config snippets in a Drawer body
 * - Copyable commands or config the user will paste into a tool
 * - Any single labelled, copyable code sample
 *
 * When not to use:
 * - Do not use for inline code inside a paragraph. Use Tag.
 * - Fenced markdown blocks inside a streaming chat surface — leave them to the chat's own markdown rendering
 */

import * as React from 'react'
import { mergeProps, useHover } from 'react-aria'
import { CopyIcon, UnreadIcon } from '@/assets/icons'
import { codeToHtml, type BundledLanguage } from 'shiki'

import { cn } from '@/lib/utils'
import { ButtonIcon } from '@/components/actions/button/cmp/button-icon'
import { Tooltip } from '@/components/data-display/tooltip'
import { Hint } from '@/components/data-display/hint'

/** The grammars the product renders — a named subset of Shiki's bundle.
 *  `Extract` holds the list to what Shiki ships: a name it has no grammar
 *  for drops out of the type, and the call site that passes it stops
 *  compiling, where a free string let it through and fell back to plain
 *  text at render. Widen the list here when a new language lands. */
type CodeBlockLanguage = Extract<
  BundledLanguage,
  | 'bash'
  | 'css'
  | 'json'
  | 'markdown'
  | 'python'
  | 'tsx'
  | 'typescript'
  | 'xml'
  | 'yaml'
>

type CodeBlockProps = React.ComponentProps<'div'> & {
  /** The raw source code. */
  code: string
  /** Which grammar highlights the code — one of the languages the product
   *  renders. */
  language: CodeBlockLanguage
  /** Filename shown in the header strip. Omit to render headerless (body only). */
  filename?: string
  /** Show the Copy button in the top-right corner of the body, revealed on
   *  hover. Defaults to `true`. Applies in both views. */
  copyable?: boolean
  /** An optional line of guidance under the block. */
  hint?: string
} & (
    | {
        /** Code keeps its columns and scrolls sideways. Defaults to off. */
        wrap?: false
        /** Show the line-number gutter. Defaults to `true`. Off for content
         *  the reader transfers whole — a command, a prompt — rather than one
         *  they point at by line. */
        numbered?: boolean
      }
    | {
        /** Wrap long lines to the block width instead of scrolling them
         *  sideways, for prose-shaped snippets. A wrapped line has no one
         *  number, so the gutter is off. */
        wrap: true
        numbered?: never
      }
  )

/* With `defaultColor` off Shiki paints neither theme: it writes each
 * token's two colours as variables (`--shiki-light`, `--shiki-dark`), and
 * the base stylesheet reads the one for the mode the block sits in. */
const SHIKI_THEMES = { light: 'github-light', dark: 'aurora-x' } as const

function CodeBlock({
  code,
  language,
  filename,
  copyable = true,
  numbered = true,
  wrap = false,
  hint,
  className,
  ...rest
}: CodeBlockProps) {
  const [html, setHtml] = React.useState<string>('')
  const [copied, setCopied] = React.useState(false)
  /* The block is a plain box, so nothing of React Aria's marks it hovered:
   * the hook does, as data-hovered, which the copy button's reveal reads. */
  const { hoverProps, isHovered } = useHover({})

  React.useEffect(() => {
    let cancelled = false
    codeToHtml(code, {
      lang: language,
      themes: SHIKI_THEMES,
      defaultColor: false,
    })
      .then((output) => {
        if (!cancelled) setHtml(output)
      })
      .catch(() => {
        if (!cancelled) setHtml('')
      })
    return () => {
      cancelled = true
    }
  }, [code, language])

  function handleCopy() {
    navigator.clipboard
      .writeText(code)
      .then(() => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1500)
      })
      .catch(() => {
        // The browser refuses the clipboard without permission or a secure
        // page; the button then stays as it was, with nothing to report.
      })
  }

  const block = (
    <div
      data-slot={hint ? undefined : 'code-block'}
      className={cn(
        'group/code-block',
        'bg-code overflow-clip rounded-md',
        hint ? undefined : className,
      )}
      data-hovered={isHovered || undefined}
      {...mergeProps(hint ? {} : rest, hoverProps)}
    >
      {filename && (
        <div
          /* A fixed height, not the filename's own, so blocks side by side
           * start their code level. */
          className={cn(
            'flex h-10 items-center px-3',
            'border-primary border-b-0.75 border-solid',
          )}
        >
          <Tooltip label={filename}>
            <span className="text-label-sm-mono text-secondary min-w-0 flex-1 truncate uppercase">
              {filename}
            </span>
          </Tooltip>
        </div>
      )}

      {/* The Copy button sits beside the scrolling body, not over it, so it
       * stays put while long lines scroll sideways. */}
      <div className="flex items-start">
        <div
          /* The base stylesheet numbers Shiki's lines and colours its tokens
           * through this slot, and draws the gutter only under
           * data-numbered. */
          data-slot="code-block-body"
          data-numbered={(numbered && !wrap) || undefined}
          className={cn(
            'min-w-0 flex-1 py-3 pl-3',
            copyable ? 'pr-2' : 'pr-3',
            wrap
              ? '[&_pre]:wrap-anywhere [&_pre]:whitespace-pre-wrap'
              : 'overflow-x-auto',
          )}
          dangerouslySetInnerHTML={{
            __html:
              html ||
              `<pre class="shiki" style="background-color:transparent"><code>${escapeHtml(
                code,
              )}</code></pre>`,
          }}
        />
        {copyable && (
          /* Hidden by opacity, not display, so nothing reflows as it
           * appears; a touch screen has no hover to reveal it with, so there
           * it always shows. */
          <span
            className={cn(
              'inline-flex shrink-0 pt-3 pr-3',
              'group-has-state-focus/code-block:opacity-100 group-state-hover/code-block:opacity-100',
              '[@media(hover:none)]:opacity-100',
              copied ? 'opacity-100' : 'opacity-0',
            )}
          >
            <ButtonIcon
              variant="tertiary"
              size="sm"
              icon={copied ? UnreadIcon : CopyIcon}
              label={copied ? 'Copied' : 'Copy code'}
              onClick={handleCopy}
            />
          </span>
        )}
      </div>
    </div>
  )
  if (!hint) return block
  return (
    <div
      data-slot="code-block"
      className={cn('flex flex-col gap-1.5', className)}
      {...rest}
    >
      {block}
      <Hint>{hint}</Hint>
    </div>
  )
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export { CodeBlock, type CodeBlockProps, type CodeBlockLanguage }
