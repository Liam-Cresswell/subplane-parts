/**
 * Spec page parts
 * Places the breadcrumb spec page's examples.
 *
 * Level: page
 *
 * When to use:
 * - Use as worked examples of the props
 *
 * When not to use:
 * - Do not ship it. It mounts the examples into the spec page.
 */

import * as React from 'react'
import { createRoot } from 'react-dom/client'

import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { BreadcrumbBar } from '@/components/navigation/breadcrumb-bar'
import './entry.css'

const mount = (id: string, node: React.ReactNode) => {
  const el = document.getElementById(id)
  if (el) createRoot(el).render(<React.StrictMode>{node}</React.StrictMode>)
}

mount(
  'bc2',
  <Breadcrumb items={[{ label: 'Components', href: '#' }, { label: 'Button' }]} />,
)
mount(
  'bc4',
  <Breadcrumb
    items={[
      { label: 'Workspace', href: '#' },
      { label: 'Settings' },
      { label: 'Members', href: '#' },
      { label: 'Invitations' },
    ]}
  />,
)
mount(
  'bc6',
  <Breadcrumb
    items={[
      { label: 'Workspace', href: '#' },
      { label: 'Projects', href: '#' },
      { label: 'Checkout', href: '#' },
      { label: 'Screens', href: '#' },
      { label: 'Payment', href: '#' },
      { label: 'Card form' },
    ]}
  />,
)
mount(
  'bar',
  <BreadcrumbBar
    items={[
      { label: 'Design system', href: '#' },
      { label: 'Components', href: '#' },
      { label: 'Button' },
    ]}
    searchPlaceholder="Search components, tokens, issues"
    searchShortcut={['⌘', 'K']}
  />,
)
