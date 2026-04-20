




import { useContext } from "react"
import { QContext } from "./../Store/GlobalState"

export const Question = () => {

    const { questionAndAnswers } = useContext(QContext)
    const { text } = questionAndAnswers

    return (


        <h2>
            {text}
        </h2>


    )

}
export default Question