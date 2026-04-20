


import { useState, useRef } from "react";
import questions from "./questions";
import { QContext } from "./Store/GlobalState"
import Quiz from "./Components/Quiz";
import QuestionTimer from "./Components/QuestionTimer"
import Question from "./Components/Question";
import Answers from "./Components/Answers ";
import Summary from "./Components/Summary ";
let idNumber = 0

function App() {

    const [questionAnswers, setQuestionAnswers] = useState({})
    const [speedUpTimer, setSpeedUpTimer] = useState(false)
    const [answer, setAnswer] = useState({ qIndex: null, color: "" })
    const [results, setResults] = useState({})
    const dialogRef = useRef()
    const UpdateQuestionAnswers = () => {

        if (idNumber !== 7) {
            setQuestionAnswers(questions[idNumber])
            idNumber = idNumber + 1
        }

    }

    const SpeedTimerFunction = (speedOption) => {

        if (speedOption !== speedUpTimer) {
            setSpeedUpTimer(speedOption)
        }


    }

    const CheckUserAnswer = (action, answerIndex) => {

        if (action === "highlight")
            setAnswer({ qIndex: answerIndex, color: "selected" })
        else if (action === "compare") {
            if (answer.qIndex === questionAnswers["rightAnswer"]) {
                setAnswer({ ...answer, color: "correct" })
            }
            else if (answer.qIndex !== questionAnswers["rightAnswer"]) {
                setAnswer({ ...answer, color: "wrong" })
            }
        } else if (action === "reset")
            setAnswer({ qIndex: null, color: "" })

    }

    console.log(results)

    const CalculateResults = (uanswer) => {

        if (uanswer === "correct")
            setResults((oldResults) => {
                let a = { ...oldResults }
                a.rightAnswers ? a.rightAnswers = a.rightAnswers + 1 : a.rightAnswers = 1
                if (a.answers)
                    a.answers = [...a.answers, {
                        q: questionAnswers.text,
                        a: questionAnswers.answers[answer.qIndex],
                        s: uanswer
                    }]
                else
                    a.answers = [{
                        q: questionAnswers.text,
                        a: questionAnswers.answers[answer.qIndex],
                        s: uanswer
                    }]
                return a
            })
        else if (uanswer === "wrong")
            setResults((oldResults) => {
                let a = { ...oldResults }
                a.wrongAnswers ? a.wrongAnswers = a.wrongAnswers + 1 : a.wrongAnswers = 1
                if (a.answers)
                    a.answers = [...a.answers, {
                        q: questionAnswers.text,
                        a: questionAnswers.answers[answer.qIndex],
                        s: uanswer
                    }]
                else
                    a.answers = [{
                        q: questionAnswers.text,
                        a: questionAnswers.answers[answer.qIndex],
                        s: uanswer
                    }]
                return a
            })
        else
            setResults((oldResults) => {
                let a = { ...oldResults }
                a.noAnswers ? a.noAnswers = a.noAnswers + 1 : a.noAnswers = 1
                if (a.answers)
                    a.answers = [...a.answers, {
                        q: questionAnswers.text,
                        a: questionAnswers.answers[answer.qIndex],
                        s: uanswer
                    }]
                else
                    a.answers = [{
                        q: questionAnswers.text,
                        a: questionAnswers.answers[answer.qIndex],
                        s: uanswer
                    }]
                return a
            })

    }

    const ShowResults = () => {
        dialogRef.current.showModal()
    }
    // console.log(results)

    if (idNumber === 0)
        UpdateQuestionAnswers()

    const globalStateValue = {
        questionAndAnswers: questionAnswers,
        QuestionAnswersFunction: UpdateQuestionAnswers,
        speedTimer: speedUpTimer,
        SkipFunction: SpeedTimerFunction,
        questionResult: answer,
        questionResultFunction: CheckUserAnswer,
        userResults: results,
        userResultsFunction: CalculateResults

    }

    return (


        <QContext value={globalStateValue}>
            <Quiz>
                <section id="question">
                    <QuestionTimer ShowResults={ShowResults} />
                    <Question />
                </section>
                <section id="answers">
                    <Answers />
                </section>
                <Summary dialogRef={dialogRef} />




            </Quiz>
        </QContext >
    )



}

export default App;
