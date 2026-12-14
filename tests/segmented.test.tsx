import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Segmented } from '../src/ui/segmented'

const options = [{ value: 'm', label: 'Mètres' }, { value: 'c', label: 'Centimètres' }, { value: 'x', label: 'Autre', disabled: true }]

describe('Segmented', () => {
  it('flèches haut/bas et gauche/droite changent le choix, sans l’option désactivée', async () => {
    const spy = vi.fn()
    render(<Segmented label="Unité" options={options} onValueChange={spy} />)
    await userEvent.tab()
    expect(screen.getByRole('radio', { name: 'Mètres' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    expect(spy).toHaveBeenLastCalledWith('c')
    expect(screen.getByRole('radio', { name: 'Centimètres' })).toHaveAttribute('aria-checked', 'true')
    await userEvent.keyboard('{ArrowRight}')
    expect(spy).toHaveBeenLastCalledWith('m')
    await userEvent.keyboard('{ArrowUp}')
    expect(spy).toHaveBeenLastCalledWith('c')
  })

  it('groupe désactivé : aucun choix possible', async () => {
    const spy = vi.fn()
    render(<Segmented label="Unité" options={options} onValueChange={spy} disabled />)
    await userEvent.click(screen.getByRole('radio', { name: 'Centimètres' }))
    expect(spy).not.toHaveBeenCalled()
  })

  it('accepte encore `onChange` (déprécié)', async () => {
    const spy = vi.fn()
    render(<Segmented label="Unité" options={options} onChange={spy} />)
    await userEvent.click(screen.getByRole('radio', { name: 'Centimètres' }))
    expect(spy).toHaveBeenCalledWith('c')
  })
})
