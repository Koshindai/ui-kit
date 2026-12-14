import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

/* Sans globals de vitest, Testing Library ne nettoie pas seul entre deux tests. */
afterEach(cleanup)

/* jsdom n'a pas ResizeObserver (Segmented mesure son indicateur) : un observateur qui ne fait rien. */
globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} }
