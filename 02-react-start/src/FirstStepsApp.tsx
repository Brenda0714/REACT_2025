import { ItemCounter } from "./shopping-cart/ItemCounter";


export function FirstStepsApp() {

    return (
        <>
            <h1>Carrito de Compras</h1>

            <ItemCounter name="Nintendo Switch 2" quantity={5} />
            <ItemCounter name="Pro Controller" quantity={10}/>
            <ItemCounter name="Super Smash" quantity={2}/>

        </>);

}