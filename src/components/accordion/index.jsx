import { use, useState } from "react"
import data from "./data"
import "./style.css"

const Accordian = () => {

    const [selected, setSelected] = useState()
    const [enableMulti, setEnableMulti] = useState(false)
    const [MultiSeclect, setMultiSelect] = useState([])


    const handleMulti = () => {
        enableMulti === false ? setEnableMulti(true) : setEnableMulti(false)
        console.log(enableMulti)
    }

    const handleSingle = (e) => {
        setSelected(e === selected ? null : e)
    }
    return <>
        <div className="container">
            {data.map(dataitem => {
                return <div className="main-section" onClick={() => handleSingle(dataitem.id)}>
                    <div className="drawer">
                        <h3>{dataitem.question}</h3>
                        <span onClick={handleSingle}>+</span>
                    </div>
                    {(selected === dataitem.id) ? <div>{dataitem.answer}</div> : null}

                </div>
            })}
        </div>

    </>
}

export default Accordian