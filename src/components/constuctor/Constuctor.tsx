import { Item } from "../Item";
import { RightSide } from "./RightSide";


export function Constructor(){
    return(
        <div
            className="flex flex-row justify-center items-center border border-red-50 border-solid h-[550px]"
        >
            <div className="w-[60%]" id="leftSide">left side</div>
            <RightSide></RightSide>
        </div>
    )
}