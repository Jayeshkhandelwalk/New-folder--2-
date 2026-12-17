import { ctx} from "../canvas";
import Bird from "../assets/bird.png"
import { useEffect } from "react";
import { useRef } from "react";

let movement={
    x:100,
    y:100,
    dx:0,
    dy:2
  };
function gravity(){
    console.log(movement.y)
    movement.y+=movement.dy;
    window.requestAnimationFrame(gravity)
}
export function DrawBird(){
    const  Birddom = useRef(null)
    
    useEffect(()=>{
        const image = Birddom.current
        function  draw(){
        ctx.drawImage(image,movement.x,movement.y,10,10)}
        if(image.complete){
            draw();
        }
        else{
            image.addEventListener("load", draw, { once: true });
        return () => image.removeEventListener("load", draw);
        }
    }),[movement.y];
    gravity()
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
