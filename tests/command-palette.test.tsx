import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { CommandPalette, type Command } from '../src/ui/command-palette'

/* jsdom n'ouvre pas de <dialog> modal : showModal et close posent seulement `open`. */
beforeAll(() => {
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true }
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; this.dispatchEvent(new Event('close')) }
})

const make = (spy: (id: string) => void): Command[] => [
  { id: 'plan', label: 'Plan de masse', group: 'Aller à', onSelect: () => spy('plan') },
  { id: 'coupe', label: 'Coupe', group: 'Aller à', onSelect: () => spy('coupe') },
  { id: 'export', label: 'Exporter', hint: 'origine', group: 'Fichier', onSelect: () => spy('export') },
]

describe('CommandPalette', () => {
  it('commandes regroupées en groupes ARIA nommés', () => {
    render(<CommandPalette open onOpenChange={() => {}} commands={make(() => {})} label="Commandes" inputLabel="Rechercher" />)
    expect(screen.getByRole('group', { name: 'Aller à' })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Fichier' })).toBeInTheDocument()
  })

  it('recherche sans casse ni accents (indice compris), flèches puis Entrée lancent la commande', async () => {
    const spy = vi.fn()
    const open = vi.fn()
    render(<CommandPalette open onOpenChange={open} commands={make(spy)} label="Commandes" inputLabel="Rechercher" />)
    await userEvent.type(screen.getByRole('combobox'), 'ORIGINE')
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Exporterorigine'])
    await userEvent.clear(screen.getByRole('combobox'))
    await userEvent.keyboard('{ArrowDown}{Enter}')
    expect(open).toHaveBeenCalledWith(false)
    await vi.waitFor(() => expect(spy).toHaveBeenCalledWith('coupe'))
  })
})
