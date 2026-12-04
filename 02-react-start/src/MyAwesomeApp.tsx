import type { CSSProperties } from "react";

    const FirstName = 'Brenda';
    const LastName = 'Cavazos';
    
    const FavoriteGames = ['mario bros', 'zelda', 'GTA'];

    const isActive =  true;

    const address = {
        zipCode: '66430',
        country: 'Mexico'
    }

    const myStyles: CSSProperties = {
        
            backgroundColor: '#fafafa',
            borderRadius: isActive ? 10 : 20,
            padding: 10,
            color: '#3d067c',
            margin: 10
        
    };
export function MyAwesomeApp() {


    return (
        <>
        <h1>{FirstName}</h1>
        <h3>{LastName}</h3>

        <p>{FavoriteGames.join(', ')}</p>
        <p>{2 + 2}</p>
// ternario para que aparezca en la pantalla el booleano
        <h1>{isActive ? 'Activo' : 'No activo'}</h1> 

        <p style={myStyles}> 
            {JSON.stringify(address)}
        </p>
        
        </>
    );
}