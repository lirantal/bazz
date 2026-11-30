'use strict'

const nock = require('nock')
const BazzClient = require('../src/BazzClient')

afterEach(() => {
  nock.cleanAll()
})

test('notifications use a replacement token after rotating credentials', async () => {
  const client = new BazzClient({ token: 'expired-token' })
  client.bazzApiUrl = 'https://bazz.example/api'

  const notification = nock('https://bazz.example', {
    reqheaders: { authorization: 'replacement-token' }
  })
    .post('/api/tokens/notifications')
    .reply(200)

  client.setToken('replacement-token')

  expect(client.getSubscriptionPreferences().token).toEqual('replacement-token')
  expect(await client.triggerNotification()).toBe(true)
  expect(notification.isDone()).toBe(true)
})
