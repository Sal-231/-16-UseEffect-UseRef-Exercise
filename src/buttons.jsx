export function DrawButton({draw}){
    return(
        <button
        className="btn"
        onClick={draw}>Draw</button>
    )
}

export function ShuffleButton({shuffle, disabled}){
    return(
        <button
        className="btn"
        onClick={shuffle}
        disabled={disabled}>Shuffle</button>
    )
}

export function TimedDraw({timedDraw, drawing}){
    return(
        <button
        className="btn"
        onClick={timedDraw}>
            {drawing ? "Stop drawing" : "Draw every second"}
        </button>
    )
}