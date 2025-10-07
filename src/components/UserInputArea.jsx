import { useState } from "react"

export function UserInputArea({onChange, UserInput}) { 
    // const [UserInput, setUserInput] = useState({
    //     initialInvestment: 1000,
    //     annualInvestment: 1200,
    //     expectedReturn: 5,
    //     duration: 10.

    // });

    // function handleChange(inputIdentifer, newValue) {
    //     setUserInput(a => {
    //         return {
    //             ...a, [inputIdentifer]: newValue
    //         }
    //     })
    // }

    return (
        <section id="user-input">
            <div className="input-group">  
                <p>
                    <label>
                        Initial Investment
                    </label>
                    <input value = {UserInput.initialInvestment}
                    onChange={(event) => onChange("initialInvestment", event.target.value)} type="number" required/>
                </p>   
            
                <p>
                    <label>
                        Annual Investment
                    </label>
                    
                    <input
                    value = {UserInput.annualInvestment}
                    onChange={(event) => onChange("annualInvestment", event.target.value)}
                    type="number" required/>
                </p>
                
                
            </div>

            <div className="input-group">   
                <p>
                <label>
                    Duration 
                </label>  
                    <input 
                    value = {UserInput.duration}
                    onChange={(event) => onChange("duration", event.target.value)}
                    type="number" required/>
                </p>
                  
                <p>
                <label>
                    Expected Return
                </label>
                    <input 
                    value = {UserInput.expectedReturn}
                    onChange={(event) => onChange("expectedReturn", event.target.value)}
                    type="number" required/>
                </p>
                
            </div>


            

        </section>
    )
} 