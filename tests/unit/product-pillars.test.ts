import { describe, expect, it } from 'vitest'
import { getProductPillars } from '@/lib/product/pillars'

describe('getProductPillars', () => {
  it('returns the initial product pillars', () => {
    const pillars = getProductPillars()

    expect(pillars).toHaveLength(3)
    expect(pillars[0]?.title).toContain('Workspace')
  })
})
