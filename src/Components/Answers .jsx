





import { useContext } from "react"
import { QContext } from "./../Store/GlobalState"

const Answers = () => {

    const { questionAndAnswers, questionResult, SkipFunction, questionResultFunction } = useContext(QContext)
    const { answers } = questionAndAnswers
    const { color, qIndex } = questionResult
    console.log(color)
    return (
        <>
            {answers && answers.map((value, index) =>
            (
                <li className="answer" key={index} >
                    <button onClick={
                        () => {
                            SkipFunction(true)
                            questionResultFunction("highlight", index)
                        }
                    } className={index === qIndex ? color : null}
                        disabled={qIndex !== null ? true : false}
                    >
                        {value}
                    </button>
                </li>
            ))}
        </>
    )

}
export default Answers 