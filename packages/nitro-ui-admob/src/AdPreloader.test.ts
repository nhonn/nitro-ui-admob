import { afterEach, beforeEach, expect, jest, test } from 'bun:test'
import { AdPreloader } from './AdPreloader'

interface FakeAd {
  id: number
  expiresAt: number
}

const hour = 60 * 60 * 1000

async function settle() {
  for (let index = 0; index < 5; index++) await Promise.resolve()
}

/** A loader whose calls succeed with ads valid for one hour, unless `failures` is positive. */
function fakeLoader(failures = 0) {
  let remainingFailures = failures
  let count = 0
  const load = jest.fn(async (): Promise<FakeAd> => {
    if (remainingFailures > 0) {
      remainingFailures--
      throw new Error('no fill')
    }
    count++
    return { id: count, expiresAt: Date.now() + hour }
  })
  return load
}

beforeEach(() => {
  jest.useFakeTimers()
  jest.setSystemTime(new Date('2026-01-01T00:00:00Z'))
})

afterEach(() => {
  jest.useRealTimers()
})

test('take returns the loaded ad once and loads the next one', async () => {
  const load = fakeLoader()
  const preloader = new AdPreloader(load)
  preloader.start()
  await settle()

  expect(preloader.take()?.id).toBe(1)
  expect(preloader.take()).toBeUndefined()
  await settle()
  expect(preloader.take()?.id).toBe(2)
  preloader.stop()
})

test('an ad is replaced when it expires', async () => {
  const load = fakeLoader()
  const preloader = new AdPreloader(load)
  preloader.start()
  await settle()

  jest.setSystemTime(Date.now() + hour)
  jest.advanceTimersByTime(hour)
  await settle()

  expect(load).toHaveBeenCalledTimes(2)
  expect(preloader.take()?.id).toBe(2)
  preloader.stop()
})

test('failed loads are retried after 5 then 10 seconds', async () => {
  const load = fakeLoader(2)
  const errors: unknown[] = []
  const preloader = new AdPreloader(load, (error) => errors.push(error))
  preloader.start()
  await settle()
  expect(load).toHaveBeenCalledTimes(1)

  jest.advanceTimersByTime(4_999)
  await settle()
  expect(load).toHaveBeenCalledTimes(1)
  jest.advanceTimersByTime(1)
  await settle()
  expect(load).toHaveBeenCalledTimes(2)

  jest.advanceTimersByTime(9_999)
  await settle()
  expect(load).toHaveBeenCalledTimes(2)
  jest.advanceTimersByTime(1)
  await settle()

  expect(load).toHaveBeenCalledTimes(3)
  expect(errors).toHaveLength(2)
  expect(preloader.take()?.id).toBe(1)
  preloader.stop()
})

test('stop drops the ready ad and ignores a load in flight', async () => {
  const pending = Promise.withResolvers<FakeAd>()
  const preloader = new AdPreloader(() => pending.promise)
  preloader.start()
  preloader.stop()
  pending.resolve({ id: 1, expiresAt: Date.now() + hour })
  await settle()

  expect(preloader.isReady).toBe(false)
  expect(preloader.take()).toBeUndefined()
})
