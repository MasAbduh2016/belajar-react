import Header from "./components/Header"
import Paragraph from "./components/Paragraph"
import Footer from "./components/Footer"
import { useState } from "react"
import FormInput from "./components/FormInput"
import InputGambar from "./components/InputGambar"
import Button from "./components/Button"
import Catatan from "./components/Catatan"
function App() {// dibawah ini 
  const [tampilkan, setTampilkan] = useState(true)
  const [buka, setBuka] = useState(true)
  const teman = ["keenan" ,"ali" , "rendy","javas","toshi"]
  const kucing = ["kucing hiu","kucing paus","kucing puding","kucing pingwin","kucing orca"]
  return (
    <div>
      <Header/>
      <Paragraph name=" Muhammad Abduh Fatih Hidayat"/>
      <Paragraph name=" Mahfud Hidayat"/>
      <Paragraph name=" Rosaeny Handayani"/>     
      <div>
        <InputGambar/>
      </div>
      <Footer/>
      <div> 
        <FormInput />
        <Button/>
        <Catatan />
        <button onClick={() => setTampilkan(!tampilkan)}className="bg-sky-400 p-3 text-white rounded-xl m-5 text-center">
          {tampilkan ? "sembunyikan tulisan" : "tampilkan tulisan"}
        </button>
        {tampilkan && <p className="bg-emerald-200 p-3 text-purple-600 rounded-xl m-5 text-center ">kucing hiu</p>}
      </div> 

      {/* Tugas */}
      <div>
        <button onClick={() => setBuka(!buka)}className="bg-amber-400 p-3 text-cyan-400 rounded-xl m-5 text center"> 
          {buka ? "sembunyikan tulisan" : "tampilkan tulisan"} 
        </button>
         {buka && <p className="bg-emerald-200 p-3 text-purple-600 rounded-xl m-5 text-center ">kucing paus</p>}
      </div>

      {/* Tugas 2 */}
      

      <h5>teman saya di kelas 4!!!!!!</h5>
      <div className="bg-hero-pattern">
        <ul className="bg-sky-500/100 text-center font-bold m-7 rounded-full p-9 shadow-[0_35px_35px_rgba(0,0,0,0.25)] font-bold text-2xl "> 
          {teman.map ((nama, index) => (
            <li key={index}>{nama}</li>
          ))}
        </ul>
      </div>

      {/* tugas 2 */}
       <h5>kucing!!!!!!!!!!!!!!!!!!!!!!!!</h5>
      <div className="bg-hero-pattern">
        <ul className="bg-amber-500/100 text-center font-bold m-7 rounded-full p-9 shadow-[0_35px_35px_rgba(0,0,0,0.25)] font-bold text-2xl "> 
          {kucing.map ((nama, index) => (
            <li key={index}>{nama}</li>
          ))}
        </ul>
      </div>
    </div>

  )
}

export default App


