import React from 'react'

export default function Folder2({name,email,role,city,blood}) {
  return (
    <div className='para1'>
      <p><strong>Name :</strong> {name}</p>
      <p><strong>Email :</strong> {email}</p>
      <p><strong>Role :</strong> {role}</p>
      <p><strong>City :</strong> {city}</p>
      <p><strong>Blood Group :</strong> {blood}</p>
    </div>
  )
}




