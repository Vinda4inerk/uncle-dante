
export function Item(){
    return(
        <div className="grid grid-cols-[75px_auto] p-1 m-1  rounded-md combo-item"> {/* box-shadow: rgba(6, 5, 50, 0.1) 0px 6px 20px */}
            <div>
                <img alt="img">
                </img>
            </div>
            <div>
                <div>
                    <h1>Item name</h1>
                    <p className="size_mass">size, dough, mass </p>
                </div>
                <div>
                    <p className="item-description">description</p>
                </div>
                <div>
                    <button className="rounded-xl bg-orange-300 px-3 py-0.5 text-black">
                        change item
                    </button>
                    <button className="rounded-xl bg-orange-300 px-3 py-0.5 text-black">
                        reduct ingreedients
                    </button>
                </div>
            </div>
        </div>
    )
}