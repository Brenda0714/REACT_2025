import type { CSSProperties } from "react"

const mystyle: CSSProperties = {

    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginTop: 10
}

interface Props {
    name: string,
    quantity: number | undefined;
}

export const ItemCounter = ({name, quantity}: Props) => {

    const handleClick = () => {
        console.log(`Click en ${ name }`)
    }

  return (
    <section style={mystyle}>
        <span style={{width: 150}}> {name}  </span>
        <button
        onClick={handleClick}>+1</button>
        <span>{quantity}</span>
        <button>-1</button>
    </section>

)
    
  
}
