import { SmokingCessationResult, SmokingCessationInput } from '../logic/smokingCessationCalculations';

interface BreakdownTableProps {
    result: SmokingCessationResult;
    inputs: SmokingCessationInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const programLabels = { group: 'Group counseling', individual: 'Individual counseling', online: 'Online program' };
    const durationLabels = { '4weeks': '4 weeks', '8weeks': '8 weeks', '12weeks': '12 weeks' };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table>
                <thead><tr><th>Component</th><th style={{ textAlign: 'right' }}>Estimate</th></tr></thead>
                <tbody>
                    <tr><td>Program Type</td><td style={{ textAlign: 'right' }}>{programLabels[inputs.programType]}</td></tr>
                    <tr><td>Duration</td><td style={{ textAlign: 'right' }}>{durationLabels[inputs.duration]}</td></tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Program Cost</td><td style={{ textAlign: 'right' }}>{formatCurrency(result.programCostLow)} – {formatCurrency(result.programCostHigh)}</td>
                    </tr>
                    {result.medicationCostHigh > 0 && (
                        <tr><td>Medication Cost</td><td style={{ textAlign: 'right' }}>{formatCurrency(result.medicationCostLow)} – {formatCurrency(result.medicationCostHigh)}</td></tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Cost</td><td style={{ textAlign: 'right' }}>{formatCurrency(result.totalCostLow)} – {formatCurrency(result.totalCostHigh)}</td>
                    </tr>
                    {result.insuranceSavingsHigh > 0 && (
                        <tr style={{ color: 'var(--color-positive)' }}>
                            <td>Insurance Covers</td><td style={{ textAlign: 'right' }}>{formatCurrency(result.insuranceSavingsLow)} – {formatCurrency(result.insuranceSavingsHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.outOfPocketHigh <= 300 ? 'var(--color-positive)' : 'var(--color-negative)' }}>
                        <td>Your Out-of-Pocket</td><td style={{ textAlign: 'right' }}>{formatCurrency(result.outOfPocketLow)} – {formatCurrency(result.outOfPocketHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Yearly Savings If You Quit</td><td style={{ textAlign: 'right' }}>{formatCurrency(result.yearlySavingsFromQuitting)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
