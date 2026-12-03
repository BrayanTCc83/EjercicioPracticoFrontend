import { ERRORS, validateAlias, type ValidateAliasResult } from "@/features/cards/utils/validate-alias";
import { describe, expect, test } from "vitest";

interface CaseValidateAliasTest {
    testString: string
    resultExpect: ValidateAliasResult
};

describe('Test function validateAlias that expects alias should be betweeen 3 and 20 chars and wihtout special chars.', () => {
    const cases: CaseValidateAliasTest[] = [
        {
            testString: '  Viajes  ',
            resultExpect: {
                normalizedAlias: 'Viajes',
                error: null,
            }
        },
        {
            testString: 'Mi tarjeta principal',
            resultExpect: {
                normalizedAlias: 'Mi tarjeta principal',
                error: null,
            }
        },
        {
            testString: 'José María',
            resultExpect: {
                normalizedAlias: 'José María',
                error: null,
            }
        },
        {
            testString: 'ABC',
            resultExpect: {
                normalizedAlias: 'ABC',
                error: null,
            }
        },
        {
            testString: '12345678901234567890',
            resultExpect: {
                normalizedAlias: '12345678901234567890',
                error: null,
            }
        },
        {
            testString: '',
            resultExpect: {
                normalizedAlias: '',
                error: ERRORS.REQUIRED_ALIAS,
            }
        },
        {
            testString: 'AB',
            resultExpect: {
                normalizedAlias: 'AB',
                error: ERRORS.INVALID_LENGHT,
            }
        },
        {
            testString: ' A ',
            resultExpect: {
                normalizedAlias: 'A',
                error: ERRORS.INVALID_LENGHT,
            }
        },
        {
            testString: '123456789012345678901',
            resultExpect: {
                normalizedAlias: '123456789012345678901',
                error: ERRORS.INVALID_LENGHT,
            }
        },
        {
            testString: 'Mi@tarjeta',
            resultExpect: {
                normalizedAlias: 'Mi@tarjeta',
                error: ERRORS.SPECIAL_CHARS,
            }
        },
        {
            testString: 'Tarjeta!',
            resultExpect: {
                normalizedAlias: 'Tarjeta!',
                error: ERRORS.SPECIAL_CHARS,
            }
        },
        {
            testString: 'Tarjeta#1',
            resultExpect: {
                normalizedAlias: 'Tarjeta#1',
                error: ERRORS.SPECIAL_CHARS,
            }
        },
    ];
    for(const { testString, resultExpect } of cases) {
        test(`Test validateAlias('${testString}') = ${resultExpect}`, () => {
            expect(validateAlias(testString)).toEqual(resultExpect);
        })
    }
});