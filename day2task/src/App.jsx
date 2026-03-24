import React from 'react'
import Folder2 from './Folder2'
import './App.css'

export default function App() {
    const name = "Naveen"
    const email = "naveen@gmail.com"
    const role = "Web Developer"
    const city = "Salem"
    const blood = "O+ve"
    const name2 = "Kumar"
    const email2 = "kumar1333@gmail.com"
    const role2 = "Software Developer"
    const city2 = "Namakal"
    const blood2 = "AB-ve"
    const name3 = "Kamal"
    const email3 = "kamal13666@gmail.com"
    const role3 = "Frontend Developer"
    const city3 = "Salem"
    const blood3 = "A+ve"
    const name4 = "Sathis"
    const email4 = "sathis334@gmail.com"
    const role4 = "java Developer"
    const city4 = "madurai"
    const blood4 = "B+ve"
    const name5 = "Kathir"
    const email5 = "kathir13444@gmail.com"
    const role5 = "Backend Developer"
    const city5 = "Chennai"
    const blood5 = "O+ve"
    

  return (
    <div>
      <h1 className='head1'>Props (Parent & Child Components)</h1>
      <div className="content1">
      <Folder2 name={name} email={email} role={role} city={city} blood={blood} className = "name1"/>
      <Folder2 name={name2} email={email2} role={role2} city={city2} blood={blood2}/>
      <Folder2 name={name3} email={email3} role={role3} city={city3} blood={blood3}/>
      <Folder2 name={name4} email={email4} role={role4} city={city4} blood={blood4}/>
      <Folder2 name={name5} email={email5} role={role5} city={city5} blood={blood5}/>
      </div>
    </div>
  )







  
}
