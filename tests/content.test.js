import test from 'node:test'
import assert from 'node:assert/strict'
import { hero } from '../src/data/hero.js'
import { steps } from '../src/data/steps.js'
import { demo, tiers } from '../src/data/demo.js'
import { pricing } from '../src/data/pricing.js'
import { navigation } from '../src/data/navigation.js'

test('source categories and pipeline stages match the structural facts', () => {
  assert.equal(hero.sources.length, 5)
  assert.equal(steps.length, 4)
  assert.deepEqual(
    steps.map((step) => step.number),
    [1, 2, 3, 4],
  )
})

test('demo tiers and illustrative pricing use the same module groupings', () => {
  assert.deepEqual(
    tiers.map((tier) => tier.name),
    ['Starter', 'Growth', 'Enterprise'],
  )
  for (const tier of tiers) {
    const plan = pricing.plans.find((item) => item.id === tier.id)
    assert.ok(plan)
    assert.deepEqual(plan.features, tier.modules)
  }
  assert.equal(demo.bullets.length, 3)
})

test('navigation targets are unique and use in-page anchors', () => {
  const ids = navigation.map((item) => item.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(ids.includes('demo'))
  assert.ok(ids.includes('pricing'))
  assert.ok(ids.includes('contact'))
})
