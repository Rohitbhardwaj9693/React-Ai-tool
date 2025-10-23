import { useEffect, useState } from "react"
import { checkHeading, replaceHeading } from "../Helper"
import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import ReactMarkdown from 'react-markdown'

const Answer=({ans,index ,totalResult ,type})=>{
    // console.log(ans,key)
    const [heading , setHeading] = useState(false)
    const [answer,setAnswer] = useState(ans)

    useEffect(()=>{
        if(checkHeading(ans)){
            setHeading(true)
            setAnswer(replaceHeading(answer))
        }
    },[])

    const render={
        code({node,inline,className,children,...props}){
            const match= /language-(\w+)/.exec(className || '' );
            return !inline && match?(
                <SyntaxHighlighter>
                    {...props}
                    children = {String(children).replace(/\n$/,'')}
                    language={match[1]}
                    style = {dark}
                    preTag="div"
                </SyntaxHighlighter>
            ):(
                <code {...props} className={className}>
                    {children}
                </code>
            )
        }
    }

  
    return(
        <>
            {
                index==0 && totalResult>1?<span className="pt-3 text-lg block text-white">{answer}</span>
                :heading?<span className="pt-3 text-lg block text-white">{answer}</span> 
                :<span className= {type=="q"?'pl-3':'pl-1'}>
                    <ReactMarkdown component={render}>
                      {answer}
                    </ReactMarkdown>
                    
                    </span>
            }
            
        </>
    )
}
export default Answer