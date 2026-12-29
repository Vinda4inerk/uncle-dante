import { Item } from "../Item";

export function RightSide(){
    return(
        <div className="w-[40%] grid grid-rows-[100px_auto_100px] justify-center items-stretch h-full" id="rightSide"> {/* flex flex-col justify-stretch items-start */}
            <div className="flex flex-col justify-center items-start">
                <h2>Название комбо</h2>
                <p>описание комбо бла бла бла бла</p>
            </div>
            <div>
                <Item></Item>
                <div>item 2</div>
                <div> item 3</div>
            </div>
            <div className="flex flex-col justify-between">
                <h2>999</h2>
                <h3>888 (если есть скидка)</h3>
                <button>в корзину</button>
            </div>
        </div>
    )
}