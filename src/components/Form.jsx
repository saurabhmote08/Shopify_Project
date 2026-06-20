
import axios from "axios"
import { useRef } from "react"



export default function Form() {

    const email = useRef()
    const password = useRef()

   async function handleSubmit() {
        console.log(email.current.value, password.current.value)

    //    await  fetch("http://localhost:8080/register",{
    //     method:"POST",
    //     headers:{
    //         "Content-Type":"application/json"
    //     },
    //     body:JSON.stringify({
    //         email: email.current.value,
    //         password: password.current.value
    //     })
    //     })

       await axios.post("http://localhost:3000/login",{
            email: email.current.value,
            password: password.current.value
        })   
    }

    async function handleSubmit(){
        console.log(email.current.value,password.current.value)
    await axios.get("http://:3000/deleteById",{
        email:email.current.value,
        password: password.current.value
    })    
    }

    return (
        <>
            <form>
                <input ref={email} type="text" placeholder="enter email" />
                <input ref={password} type="text" placeholder="enter password" />
                <input type="button" value="click" onClick={handleSubmit} />
            </form>
        </>
    )
}