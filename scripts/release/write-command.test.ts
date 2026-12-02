import { describe, expect, it, spyOn } from 'bun:test'
import { writeCommand } from './write-command'

describe('writeCommand', () => {
  it('prints a command and runs it, failing loudly when it fails; on a dry run it only prints it', () => {
    const printed: string[] = []
    const print = (line: string) => void printed.push(line)
    writeCommand(['true'], false, print)
    writeCommand(['false'], true, print)
    expect(printed).toEqual(['$ true', '$ false (dry run)'])
    expect(() => writeCommand(['false'], false, print)).toThrow('false failed')
  })
  it('prints to standard output unless told otherwise', () => {
    const write = spyOn(process.stdout, 'write').mockImplementation(() => true)
    writeCommand(['false'], true)
    const calls = write.mock.calls.map(call => call[0])
    write.mockRestore()
    expect(calls).toEqual(['$ false (dry run)\n'])
  })
})
