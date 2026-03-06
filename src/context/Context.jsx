import { createContext ,useEffect} from "react"
import runChat from "../config/gemini"

export const Context = createContext()

const ContextProvider = (props) => {


    const onSent = async (prompt) => {
        const result = await runChat(prompt)
        console.log(result)
    }

    useEffect(() => {
        onSent("what is js?")
    }, [])

    const contextValue = {

    }

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider