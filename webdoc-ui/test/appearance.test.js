import assert from 'node:assert/strict'
import test from 'node:test'
import { mergeAppearance } from '../src/data/appearance.js'

test('legacy appearance navigation defaults to visible and opens in a new tab', () => {
  const appearance = mergeAppearance({
    navigation: [
      {
        label: 'Docs',
        href: '/docs',
        links: [{ label: 'Guide', href: '/guide' }],
      },
    ],
  })

  assert.equal(appearance.header.showPrint, false)
  assert.equal(appearance.header.ctaOpenInSameTab, false)
  assert.equal(appearance.navigation[0].visible, true)
  assert.equal(appearance.navigation[0].openInSameTab, false)
  assert.equal(appearance.navigation[0].links[0].visible, true)
  assert.equal(appearance.navigation[0].links[0].openInSameTab, false)
})

test('appearance navigation preserves visibility and same-tab options recursively', () => {
  const appearance = mergeAppearance({
    header: { showPrint: true, ctaOpenInSameTab: true },
    navigation: [
      {
        label: 'Docs',
        href: '/docs',
        visible: false,
        openInSameTab: true,
        links: [
          {
            label: 'Guide',
            href: '/guide',
            visible: true,
            openInSameTab: true,
          },
        ],
      },
    ],
  })

  assert.equal(appearance.header.showPrint, true)
  assert.equal(appearance.header.ctaOpenInSameTab, true)
  assert.equal(appearance.navigation[0].visible, false)
  assert.equal(appearance.navigation[0].openInSameTab, true)
  assert.equal(appearance.navigation[0].links[0].visible, true)
  assert.equal(appearance.navigation[0].links[0].openInSameTab, true)
})
