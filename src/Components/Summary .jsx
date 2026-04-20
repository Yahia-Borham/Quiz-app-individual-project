



import { useContext } from "react"
import { QContext } from "./../Store/GlobalState"
import summaryImg from "./../assets/quiz-complete.png"
const Summary = ({ dialogRef }) => {

    const { userResults } = useContext(QContext)
    const { rightAnswers, wrongAnswers, noAnswers, answers } = userResults
    const answeredCorrectly = answers && (rightAnswers / answers.length) * 100
    const answeredIncorrectly = answers && (wrongAnswers / answers.length) * 100
    const Skipped = answers && (noAnswers / answers.length) * 100
    console.log(answeredCorrectly)
    console.log(answeredIncorrectly)
    console.log(Skipped)

    return (
        <dialog id="summary" ref={dialogRef} >

            <img src={summaryImg} alt="Summary Image Here" />

            <h2>QUIZ COMPLETED</h2>

            <section id="summary-stats">
                <p>
                    <span className="number">{answeredCorrectly ? Math.round(answeredCorrectly) : 0}%</span>
                    <span className="text">answered correctly</span>
                </p>
                <p>
                    <span className="number">{answeredIncorrectly ? Math.round(answeredIncorrectly) : 0}%</span>
                    <span className="text">answered incorrectly</span>
                </p>
                <p>
                    <span className="number">{Skipped ? Math.round(Skipped) : 0}%</span>
                    <span className="text">skipped </span>
                </p>
            </section>


            {answers && answers.map((value, index) => (
                <ol key={index}>
                    <h3>{index + 1}</h3>
                    <li className="question">{value.q}</li>
                    <li className={`user-answer ${value.s}`}>{value.a}</li>
                </ol>
            ))}


        </dialog>
    )
}
export default Summary  