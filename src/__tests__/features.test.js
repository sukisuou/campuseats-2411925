import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { formatCountdown } from '../features.js'

describe('Daily special countdown', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-12-19T12:00:00Z'))
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('formats 2 h 5 min remaining', () => {
        const end = Date.now() + (2 * 60 + 5) * 60 * 1000
        expect(formatCountdown(end)).toBe('02:05:00')
    })

    it('formats under 1 min remaining', () => {
        const end = Date.now() + 30 * 1000
        expect(formatCountdown(end)).toBe('00:00:30')
    })

    it('returns Ended when the special has already ended', () => {
        const end = Date.now() - 10 * 1000
        expect(formatCountdown(end)).toBe('Ended')
    })

    it('returns Ended when no end time is provided', () => {
        expect(formatCountdown(null)).toBe('Ended')
    })
})