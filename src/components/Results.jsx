import {calculateInvestmentResults, formatter} from "../util/investment";

export default function Result({UserInput}) {
    const data = calculateInvestmentResults(UserInput);
    console.log(data);
    const initialInvestmentData = data[0].valueEndOfYear - data[0].interest - data[0].annualInvestment;
    return (
        <>
        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment Value</th>
                    <th>Interest (Year)</th>
                    <th>Total interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>
            <tbody>
                {data.map((a) => {
                    
                    const totalInterest = a.valueEndOfYear - a.annualInvestment * a.year;
                    const totalAmountInvested = a.valueEndOfYear - totalInterest;
                    return <tr key={a.year}>
                        <td>{a.year}</td>
                        <td>{formatter.format(a.annualInvestment)}</td>
                        <td>{formatter.format(a.interest)}</td>
                        <td>{formatter.format(totalInterest)}</td>
                        <td>{formatter.format(totalAmountInvested)}</td>
                    </tr>
                })}
            </tbody>

        </table>
        

        </>
    )
}