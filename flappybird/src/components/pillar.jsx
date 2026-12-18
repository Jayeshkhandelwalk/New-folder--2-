import {ctx} from "../canvas"
import pipe from "../assets/pillar.png"
import { useRef ,useEffect} from "react" 

export function DrawPillar(){
    const PipeImage = useRef();
    useEffect(()=>{  
    if(PipeImage.current?.complete){
        ctx.drawImage(PipeImage,100,100,100,100)
}},[])

    return(
        <img src={pipe} alt="" ref={PipeImage} />
    )
}