import { formatCardBalance, formatCardNumber } from "@/features/cards/utils/format-card.ts";
import { describe, expect, test } from "vitest";

interface CaseFormatCardNumberTest {
    testString: string
    resultExpect: string
};

describe('Test function formatCardNumber, should show 16 chars that represents the card number, however only last 4 digits are visible if exists', () => {
    const cases: CaseFormatCardNumberTest[] = [
        { testString: '1234', resultExpect: '**** **** **** 1234' },
        { testString: '123', resultExpect: '**** **** **** *123' },
        { testString: '909090', resultExpect: '**** **** **** 9090' },
        { testString: '543665', resultExpect: '**** **** **** 3665' },
    ];
    for(const { testString, resultExpect } of cases) {
        test(`Test formatCardNumber('${testString}') = ${resultExpect}`, () => {
            expect(formatCardNumber(testString)).toBe(resultExpect);
        })
    }
});

interface CaseFormatCardBalance {
    testNumber: number
    resultExpect: string
};

describe('Test function formatCardBalance, should show a number that represents card balance as MXN with two trailing digits after dot', () => {
    const cases: CaseFormatCardBalance[] = [
        { testNumber: 1250, resultExpect: '$1,250.00' },
        { testNumber: 1250.5, resultExpect: '$1,250.50' },
        { testNumber: 0, resultExpect: '$0.00' },
        { testNumber: 342.1, resultExpect: '$342.10' },
    ];
    for(const { testNumber, resultExpect } of cases) {
        test(`Test formatCardBalance('${testNumber}') = ${resultExpect}`, () => {
            expect(formatCardBalance(testNumber)).toBe(resultExpect);
        })
    }
});