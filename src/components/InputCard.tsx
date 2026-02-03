import { SmokingCessationInput } from '../logic/smokingCessationCalculations';

interface InputCardProps {
    inputs: SmokingCessationInput;
    onInputChange: (newInputs: Partial<SmokingCessationInput>) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <label htmlFor="programType">Program Type</label>
            <select
                id="programType"
                value={inputs.programType}
                onChange={(e) => onInputChange({ programType: e.target.value as SmokingCessationInput['programType'] })}
            >
                <option value="group">Group counseling</option>
                <option value="individual">Individual counseling</option>
                <option value="online">Online program</option>
            </select>

            <label htmlFor="duration">Program Duration</label>
            <select
                id="duration"
                value={inputs.duration}
                onChange={(e) => onInputChange({ duration: e.target.value as SmokingCessationInput['duration'] })}
            >
                <option value="4weeks">4 weeks</option>
                <option value="8weeks">8 weeks</option>
                <option value="12weeks">12 weeks</option>
            </select>

            <label htmlFor="medication">Medication Support</label>
            <select
                id="medication"
                value={inputs.medication}
                onChange={(e) => onInputChange({ medication: e.target.value as SmokingCessationInput['medication'] })}
            >
                <option value="no">No</option>
                <option value="yes">Yes (nicotine patches, Chantix, etc.)</option>
            </select>

            <label htmlFor="insurance">Insurance Assistance</label>
            <select
                id="insurance"
                value={inputs.insurance}
                onChange={(e) => onInputChange({ insurance: e.target.value as SmokingCessationInput['insurance'] })}
            >
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>
        </div>
    );
}
