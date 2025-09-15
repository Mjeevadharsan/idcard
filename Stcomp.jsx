import { useState } from "react";

function Stcomp(){
    const[value,setValue] = useState(100);
    return(
        <>
        <div onclick ={() => setValue(100)}>+(plus)</div>
        <div>{value}</div>
        <div onclick ={() => setValue(200)}>-(50)</div>
        </>
    )
}
export default Stcomp;