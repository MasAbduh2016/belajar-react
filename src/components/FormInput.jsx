import { useState } from "react";

export default function FormInput() {
    const [nama, setNama] = useState("")


    return (
        <div className="border-emerald">
            <h1 className="bg-emerald-300 font-serif text-2xl ">masukan nama</h1>
            {/* onchage dilakukan jika ada perubahan data di dalam kolom input */}
            <input type="text"value={nama}  onChange={(e) => setNama(e.target.value)} className="bg-purple-500/100 text-center font-bold m-9 rounded-full p-8 shadow-[0_35px_35px_rgba(0,0,0,0.25) text-2xl ]"/>
            <p className="text-2xl "> halo {nama ||  "kucing hiu"}</p>
        </div>
    );
}
