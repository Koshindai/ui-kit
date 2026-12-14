import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { TabList } from '../src/ui/tabs'

const tabs = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B', disabled: true }, { value: 'c', label: 'C' }] as const

function Tabs({ onValueChange }: { onValueChange?: (v: string) => void }) {
  const [v, setV] = useState('a')
  return <TabList label="Volets" tabs={[...tabs]} value={v} onValueChange={(x) => { setV(x); onValueChange?.(x) }} />
}

describe('TabList', () => {
  it('flèches : saute l’onglet désactivé, boucle, déplace le focus', async () => {
    const spy = vi.fn()
    render(<Tabs onValueChange={spy} />)
    await userEvent.tab()
    expect(screen.getByRole('tab', { name: 'A' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    expect(spy).toHaveBeenLastCalledWith('c')
    expect(screen.getByRole('tab', { name: 'C' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    expect(spy).toHaveBeenLastCalledWith('a')
    await userEvent.keyboard('{End}')
    expect(screen.getByRole('tab', { name: 'C' })).toHaveAttribute('aria-selected', 'true')
  })

  it('un seul onglet dans l’ordre du clavier', () => {
    render(<Tabs />)
    expect(screen.getAllByRole('tab').map((t) => t.tabIndex)).toEqual([0, -1, -1])
  })

  it('chaque onglet a un id, même sans `id` donné', () => {
    render(<Tabs />)
    for (const t of screen.getAllByRole('tab')) expect(t.id).not.toBe('')
  })

  it('accepte encore `onChange` (déprécié)', async () => {
    const spy = vi.fn()
    render(<TabList label="Volets" tabs={[...tabs]} value="a" onChange={spy} />)
    await userEvent.click(screen.getByRole('tab', { name: 'C' }))
    expect(spy).toHaveBeenCalledWith('c')
  })
})
