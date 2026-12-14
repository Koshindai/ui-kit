import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Inspector } from '../src/shell/inspector'
import { Progress } from '../src/ui/progress'
import { Slider } from '../src/ui/slider'
import { Switch } from '../src/ui/switch'

describe('Switch', () => {
  it('Espace et clic basculent ; preventDefault dans onClick l’en empêche', async () => {
    const spy = vi.fn()
    const { rerender } = render(<Switch aria-label="Grille" checked={false} onCheckedChange={spy} />)
    await userEvent.tab()
    await userEvent.keyboard(' ')
    expect(spy).toHaveBeenLastCalledWith(true)
    rerender(<Switch aria-label="Grille" checked={false} onCheckedChange={spy} onClick={(e) => e.preventDefault()} />)
    await userEvent.click(screen.getByRole('switch'))
    expect(spy).toHaveBeenCalledTimes(1)
  })
})

describe('Inspector', () => {
  const tabs = [{ id: 'a', label: 'Pièce', content: 'pa' }, { id: 'b', label: 'Murs', content: 'pb' }]
  it('flèches entre les onglets, onValueChange, panneau nommé par l’onglet', async () => {
    const spy = vi.fn()
    render(<Inspector tabs={tabs} onValueChange={spy} />)
    screen.getByRole('tab', { name: 'Pièce' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(spy).toHaveBeenLastCalledWith('b')
    expect(screen.getByRole('tabpanel', { name: 'Murs' })).toHaveTextContent('pb')
  })
  it('accepte encore `tab` et `onTabChange` (dépréciés)', async () => {
    const spy = vi.fn()
    render(<Inspector tabs={tabs} tab="b" onTabChange={spy} />)
    expect(screen.getByRole('tabpanel')).toHaveTextContent('pb')
    await userEvent.click(screen.getByRole('tab', { name: 'Pièce' }))
    expect(spy).toHaveBeenCalledWith('a')
  })
})

describe('Progress', () => {
  it('avec un nom : barre de progression et valeur', () => {
    render(<Progress label="Import" value={30} />)
    const bar = screen.getByRole('progressbar', { name: 'Import' })
    expect(bar).toHaveAttribute('aria-valuenow', '30')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
  })
  it('sans nom : décorative', () => {
    const { container } = render(<Progress />)
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('progressbar')).toBeNull()
  })
})

describe('Slider', () => {
  it('curseur natif, nommé, aux flèches du navigateur', () => {
    render(<Slider aria-label="Heure" min={6} max={20} defaultValue={12} />)
    const s = screen.getByRole('slider', { name: 'Heure' })
    expect(s).toHaveAttribute('type', 'range')
  })
})
