import { createContext ,useEffect, useState} from "react"
import runChat from "../config/gemini"

export const Context = createContext()

const ContextProvider = (props) => {

    const[input,setInput]=useState("");
    const[recentPrompt,setrecentPrompt]=useState("");
    const[prevPrompt,setprevPrompt]=useState([]);
    const[showResult,setShowResult]=useState(false);
    const[loading,setLoading]=useState(false);
    const[resultData,setResultData]=useState("");

    const delayPara = (index, nextword) => {
        setTimeout(function () {
            setResultData(prev => prev + nextword)
        }, 75 * index)
    }

    const newchat = () => {
        setLoading(false)
        setShowResult(false)
        setResultData("")
        setrecentPrompt("")
        setInput("")
    }

    const onSent = async (prompt) => {
        setResultData("")
        setLoading(true)
        setShowResult(true)
        let response;
        if (prompt !== undefined) {
            response = await runChat(prompt);
            setrecentPrompt(prompt)
        } else {
            setprevPrompt(prev => [...prev, input])
            setrecentPrompt(input)
            response = await runChat(input)
        }

        let responseArray = response.split("**")
        let newResponse = "";
        for (let i = 0; i < responseArray.length; i++) {
            if (i === 0 || i % 2 !== 1) {
                newResponse += responseArray[i];
            }
            else {
                newResponse += "<b>" + responseArray[i] + "</b>";
            }
        }
        let newResponse2 = newResponse.split("*").join("</br>")
        let newResponseArray = newResponse2.split(" ");
        // Animate the response word by word
        newResponseArray.forEach((nextword, i) => {
            delayPara(i, nextword + " ")
        })
        // setResultData(newResponse2)
        setLoading(false)
        setInput("")
    }

    

    const contextValue = {
        prevPrompt,
        setprevPrompt,
        onSent,
        setrecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
        newchat

    }

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider