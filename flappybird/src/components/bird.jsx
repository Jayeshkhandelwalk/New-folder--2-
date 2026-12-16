import { ctx} from "../canvas";
import Bird from "../assets/bird.png"
import { useEffect } from "react";
import { useRef } from "react";

export function DrawBird(){
    const  Birddom = useRef(null)
    
    useEffect(()=>{
        const image = Birddom.current
        function  draw(){
        ctx.drawImage(image,0,0,100,100)}
        if(image.complete){
            draw();
        }
        else{
            image.addEventListener("load", draw, { once: true });
        return () => image.removeEventListener("load", draw);
        }
    },[])
    return(
    <>
        <img 
        src={Bird} 
        alt="bird " 
        class="bird"
        ref={Birddom} 
        />
    </>)

}
