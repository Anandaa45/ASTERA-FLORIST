import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { cartSubtotal, changeQuantity, orderMessage, readCart } from './cart.js'

test('cart merges quantities and never decreases below one', () => {
  let cart = changeQuantity([], 'standing-flower-c', 1)
  cart = changeQuantity(cart, 'standing-flower-c', 1)
  assert.deepEqual(cart, [{ id: 'standing-flower-c', quantity: 2 }])
  cart = changeQuantity(cart, 'standing-flower-c', -10)
  assert.equal(cart[0].quantity, 1)
})

test('subtotal uses catalogue prices and quantities', () => {
  assert.equal(cartSubtotal([{ id: 'standing-flower-c', quantity: 2 }, { id: 'papan-banner-450000', quantity: 1 }]), 1750000)
  assert.equal(cartSubtotal([{ id: 'unknown', quantity: 1 }]), null)
})

test('WhatsApp message includes all cart items and subtotal', () => {
  const message = orderMessage([{ id: 'standing-flower-c', quantity: 2 }, { id: 'papan-banner-450000', quantity: 1 }], { name: 'Tes', phone: '0812', date: '2027-01-01', time: '08:00', address: 'Kediri', greeting: 'Selamat', sender: 'Keluarga' })
  assert.match(message, /Standing Flower C x 2/)
  assert.match(message, /Papan Banner 450 x 1/)
  assert.match(message, /1\.750\.000/)
  assert.match(message, /Nama pemesan: Tes/)
  assert.match(message, /Alamat pengiriman: Kediri/)
  assert.match(message, /Tanggal kirim: 2027-01-01/)
  assert.match(message, /Waktu pengiriman: 08:00/)
  assert.match(message, /Ucapan: Selamat/)
  assert.match(message, /Dari: Keluarga/)
})

test('stored cart handles corrupt, unavailable, duplicate and unknown entries', () => {
  assert.deepEqual(readCart({ getItem: () => '{' }), [])
  assert.deepEqual(readCart({ getItem: () => { throw new Error('unavailable') } }), [])
  const saved = [{ id: 'standing-flower-c', quantity: 2 }, { id: 'standing-flower-c', quantity: 3 }, { id: 'senja-di-ubud', quantity: 9 }]
  assert.deepEqual(readCart({ getItem: () => JSON.stringify(saved) }), [{ id: 'standing-flower-c', quantity: 5 }])
})
