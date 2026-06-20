import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function ProductDetailPage() {
    const [data,setData]=useState({})

    const {id}=useParams()

    useEffect(()=>{
        const fetchData =async ()=>{
            const res=await fetch(`https://dummyjson.com/products/${id}`)
            const apiData =await res.json()
            setData(apiData)
        }
        fetchData()
    },[id])
  return (
    <div>
        <div className="container">
            <div className="row">
                <div className="col-lg-6">
                    <img src={data.thumbnail} className='w-100' alt="" />
                </div>
                <div className="col-lg-6 d-flex flex-column align-center justify-content-center ">
                    <h3>{data.title}</h3>
                    <p>{data.description}</p>
                </div>
            </div>
        </div>
    </div>
  )
}