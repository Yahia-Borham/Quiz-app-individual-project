




import { createContext } from "react";


export const QContext = createContext({
    questionAndAnswers: {},
    QuestionAnswersFunction: () => { },
    speedTimer: false,
    SkipFunction: () => { },
    questionResult: { qIndex: null, color: "" },
    questionResultFunction: () => { },
    userResults: {},
    userResultsFunction: () => { }

})

