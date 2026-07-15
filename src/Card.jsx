function Card({id, name, img}){
    return (
        <>
            <img
            className="card-display"
            src={img}
            alt="Card image"></img>
        </>
    )

}
export default Card