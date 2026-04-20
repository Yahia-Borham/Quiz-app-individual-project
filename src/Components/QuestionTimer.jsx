








import { QContext } from "./../Store/GlobalState"
import { useContext, useState, useEffect, useRef } from "react"
import mainDataFile from "./../questions"

let counter = 0
let nestedSetintervalBreaker = false

const QuestionTimer = ({ ShowResults }) => {

    const {
        speedTimer, questionResult, questionAndAnswers,
        QuestionAnswersFunction,
        questionResultFunction,
        SkipFunction,
        userResultsFunction
    } = useContext(QContext)
    const { color, qIndex } = questionResult
    const { time } = questionAndAnswers
    const [timer, setTimer] = useState(time)
    const timerBreaker = useRef()
    const timerBreaker2 = useRef()

    useEffect(() => {
        timerBreaker.current = setInterval(() => {
            setTimer((oldTimer) => oldTimer - 10)
        }, 10);
    }, [])

    if (speedTimer && nestedSetintervalBreaker === false)
        timerBreaker2.current = setInterval(() => {
            setTimer((oldTimer) => oldTimer - 10)
        }, []);

    if (speedTimer)
        nestedSetintervalBreaker = true
    else
        nestedSetintervalBreaker = false



    const HandleStop = () => {

        if (color === "selected") {
            console.log("selected option")
            SkipFunction(true)
            questionResultFunction("compare")
        } else if (color === "correct" || color === "wrong") {
            console.log("compare option")
            QuestionAnswersFunction()
            counter = counter + 1
            clearInterval(timerBreaker2.current)
            SkipFunction(false)
            userResultsFunction(color)
            questionResultFunction("reset")
            if (counter >= 7) {
                console.log("Questions END")
                clearInterval(timerBreaker.current)
                clearInterval(timerBreaker2.current)
                nestedSetintervalBreaker = true

                ShowResults()
            }
        } else if (color === "") {
            console.log("reset option")
            QuestionAnswersFunction()
            counter = counter + 1
            userResultsFunction(color)
            if (counter >= 7) {
                console.log("Questions END")
                clearInterval(timerBreaker.current)
                clearInterval(timerBreaker2.current)
                nestedSetintervalBreaker = true

                ShowResults()
            }
        }

    }

    const Skip = () => {
        setTimer(0)
    }


    if (timer <= 0) {

        HandleStop()
        console.log(counter)
        if (counter < 7)
            setTimer(mainDataFile[counter].time)
        else
            setTimer(Infinity)
    }



    return (
        <>

            <progress
                value={timer}
                max={time}
                className={questionResult.color === "selected" ? "answered" : null}
            />

            <div id="skip-action">
                <button onClick={Skip} disabled={qIndex !== null ? true : false}>Skip</button>
            </div>
        </>



    )

}
export default QuestionTimer