import { MainHeader } from "./components/MainHeader"
import { UserInputArea } from "./components/UserInputArea"
import Result from "./components/Results"
import { useState } from "react"
function App() {


  const [UserInput, setUserInput] = useState({
      initialInvestment: 1000,
      annualInvestment: 1200,
      expectedReturn: 5,
      duration: 10
  });

  const inputIsValid = UserInput.duration >= 1;

  function handleChange(inputIdentifer, newValue) {
    setUserInput(a => {
        return {
            ...a, [inputIdentifer]: +newValue
        }
    })
  }


  return (
    <>
      <MainHeader />
      <UserInputArea UserInput={UserInput} onChange={handleChange}/>
      {!inputIsValid && (<p className="center">You must enter a valid value</p>)}
      {inputIsValid && <Result UserInput={UserInput}/>}

    </>
  )
}

export default App
