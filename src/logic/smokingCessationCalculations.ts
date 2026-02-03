export interface SmokingCessationInput {
    programType: 'group' | 'individual' | 'online';
    duration: '4weeks' | '8weeks' | '12weeks';
    medication: 'no' | 'yes';
    insurance: 'no' | 'yes';
}

export interface SmokingCessationResult {
    programCostLow: number;
    programCostHigh: number;
    medicationCostLow: number;
    medicationCostHigh: number;
    totalCostLow: number;
    totalCostHigh: number;
    insuranceSavingsLow: number;
    insuranceSavingsHigh: number;
    outOfPocketLow: number;
    outOfPocketHigh: number;
    yearlySavingsFromQuitting: number;
}

export const defaultValues: SmokingCessationInput = {
    programType: 'group',
    duration: '8weeks',
    medication: 'no',
    insurance: 'no'
};

export function calculateSmokingCessationCost(input: SmokingCessationInput): SmokingCessationResult {
    // Weekly program costs by type
    const weeklyProgramCosts = {
        group: { low: 20, high: 50 },
        individual: { low: 75, high: 150 },
        online: { low: 10, high: 30 }
    };

    // Duration in weeks
    const durationWeeks = {
        '4weeks': 4,
        '8weeks': 8,
        '12weeks': 12
    };

    // Medication costs (total for program duration)
    const medicationCosts = {
        no: { low: 0, high: 0 },
        yes: { low: 150, high: 400 }
    };

    // Insurance coverage percentage
    const insuranceCoverage = {
        no: { low: 0, high: 0 },
        yes: { low: 0.50, high: 0.80 }
    };

    const weeks = durationWeeks[input.duration];

    // Calculate program cost
    const programCostLow = weeklyProgramCosts[input.programType].low * weeks;
    const programCostHigh = weeklyProgramCosts[input.programType].high * weeks;

    // Calculate medication cost
    const medicationCostLow = medicationCosts[input.medication].low;
    const medicationCostHigh = medicationCosts[input.medication].high;

    // Calculate total before insurance
    const totalCostLow = programCostLow + medicationCostLow;
    const totalCostHigh = programCostHigh + medicationCostHigh;

    // Calculate insurance savings
    const coverageRates = insuranceCoverage[input.insurance];
    const insuranceSavingsLow = totalCostLow * coverageRates.low;
    const insuranceSavingsHigh = totalCostHigh * coverageRates.high;

    // Calculate out of pocket
    const outOfPocketLow = Math.max(0, totalCostLow - insuranceSavingsHigh);
    const outOfPocketHigh = Math.max(0, totalCostHigh - insuranceSavingsLow);

    // Yearly savings from quitting (assuming pack-a-day at $10/pack)
    const yearlySavingsFromQuitting = 3650;

    return {
        programCostLow: Math.round(programCostLow),
        programCostHigh: Math.round(programCostHigh),
        medicationCostLow: Math.round(medicationCostLow),
        medicationCostHigh: Math.round(medicationCostHigh),
        totalCostLow: Math.round(totalCostLow),
        totalCostHigh: Math.round(totalCostHigh),
        insuranceSavingsLow: Math.round(insuranceSavingsLow),
        insuranceSavingsHigh: Math.round(insuranceSavingsHigh),
        outOfPocketLow: Math.round(outOfPocketLow),
        outOfPocketHigh: Math.round(outOfPocketHigh),
        yearlySavingsFromQuitting
    };
}
