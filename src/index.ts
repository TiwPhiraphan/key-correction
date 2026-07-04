const KEY_TABLE: [string, string, string, string][] = [
    ['`', '~', '_', '%'],
    ['1', '!', 'ๅ', '+'],
    ['2', '@', '/', '๑'],
    ['3', '#', '-', '๒'],
    ['4', '$', 'ภ', '๓'],
    ['5', '%', 'ถ', '๔'],
    ['6', '^', 'ุ', 'ู'],
    ['7', '&', 'ึ', '฿'],
    ['8', '*', 'ค', '๕'],
    ['9', '(', 'ต', '๖'],
    ['0', ')', 'จ', '๗'],
    ['-', '_', 'ข', '๘'],
    ['=', '+', 'ช', '๙'],
    ['q', 'Q', 'ๆ', '๐'],
    ['w', 'W', 'ไ', '"'],
    ['e', 'E', 'ำ', 'ฎ'],
    ['r', 'R', 'พ', 'ฑ'],
    ['t', 'T', 'ะ', 'ธ'],
    ['y', 'Y', 'ั', 'ํ'],
    ['u', 'U', 'ี', '๊'],
    ['i', 'I', 'ร', 'ณ'],
    ['o', 'O', 'น', 'ฯ'],
    ['p', 'P', 'ย', 'ญ'],
    ['[', '{', 'บ', 'ฐ'],
    [']', '}', 'ล', ','],
    ['\\', '|', 'ฃ', 'ฅ'],
    ['a', 'A', 'ฟ', 'ฤ'],
    ['s', 'S', 'ห', 'ฆ'],
    ['d', 'D', 'ก', 'ฏ'],
    ['f', 'F', 'ด', 'โ'],
    ['g', 'G', 'เ', 'ฌ'],
    ['h', 'H', '้', '็'],
    ['j', 'J', '่', '๋'],
    ['k', 'K', 'า', 'ษ'],
    ['l', 'L', 'ส', 'ศ'],
    [';', ':', 'ว', 'ซ'],
    ["'", '"', 'ง', '.'],
    ['z', 'Z', 'ผ', '('],
    ['x', 'X', 'ป', ')'],
    ['c', 'C', 'แ', 'ฉ'],
    ['v', 'V', 'อ', 'ฮ'],
    ['b', 'B', 'ิ', 'ฺ'],
    ['n', 'N', 'ื', '์'],
    ['m', 'M', 'ท', '?'],
    [',', '<', 'ม', 'ฒ'],
    ['.', '>', 'ใ', 'ฬ'],
    ['/', '?', 'ฝ', 'ฦ'],
]

const enToTh = new Map<string, string>()
const thToEn = new Map<string, string>()
for (const [enBase, enShift, thBase, thShift] of KEY_TABLE) {
    enToTh.set(enBase, thBase)
    enToTh.set(enShift, thShift)
    thToEn.set(thBase, enBase)
    thToEn.set(thShift, enShift)
}

export function KeyCorrection(text: string, to: 'EN' | 'TH'): string {
    const map = to === 'TH' ? enToTh : thToEn
    return [...text]
        .map(char => map.get(char) ?? char)
        .join('')
}
