import React, { Children } from "react";

export default function Square({black,children,onClick}){
    const fill = black ? 'black' : 'white'
    const stroke = black ? 'white' : 'black'

    
    return (
        <div
            onClick={onClick} 
            style={{
                backgroundColor: fill,
                color: stroke,
                width: '100%',
                height: '100%',
                display:'flex',
                alignItems:'center',
                justifyContent:'center',
                cursor:'pointer'
            }} >
        
            {children}
        
        </div>
    )
}