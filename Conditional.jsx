function Conditional(props){
    return(
    <>
      {
        props.isloggdin ?
        (
          
            <div>Welome back</div>
        ):(
          <div>login pannu da</div>
          
        )
    }
    </>
    )
}
export default Conditional;