export interface IProduct {
    name: string
    imgUrl: string
}

export interface IIngridient extends IProduct {
    protein: number
    fat: number
    carbohydrates: number
}

export interface IDish extends IProduct{
    size: string
    ingridients: Array<IIngridient>
}

export interface ICombo extends IProduct {
    items: Array<IDish>
}