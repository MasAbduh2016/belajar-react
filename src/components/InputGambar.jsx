import Gambar from "../assets/2.png"
import Gambar1 from "../assets/1.png"
import Gambar3 from "../assets/3.png"
import Gambar4 from "../assets/4.png"
import Gambar5 from "../assets/5.jpg"
import Gambar6 from "../assets/6.png"
import Gambar7 from "../assets/7.jpg"
import Gambar8 from "../assets/8.jpg"

export default function InputGambar () {
    return (
        <div className="flex flex-col justify-center items-center p-4 space-y-6">
            
            {/* GRID BARIS PERTAMA */}
            <div className="grid grid-cols-4 gap-6">
                <div className="flex flex-col mb-2">
                    <h2 className="bg-amber-300 flex justify-center text-5xl text-purple-500 items-center">Gambar</h2>
                    <img src={Gambar} alt="kucing hiu" className="bg-orange-300 h-64 w-64 border-8 mt-3 border-amber-200" />
                </div>

                <div className="flex flex-col mb-2">
                    <h2 className="bg-amber-300 flex justify-center text-5xl text-purple-500 items-center">Gambar</h2>
                    <img src={Gambar1} alt="kucing hiu" className="bg-orange-300 h-64 w-64 border-8 mt-3 border-amber-200 rounded-3xl" />
                </div>

                <div className="flex flex-col mb-2">
                    <h2 className="bg-amber-300 flex justify-center text-5xl text-purple-500 items-center">Gambar</h2>
                    <img src={Gambar3} alt="kucing hiu" className="bg-orange-300 h-64 w-64 border-8 mt-3 border-amber-200" />
                </div>

                <div className="flex flex-col mb-2">
                    <h2 className="bg-amber-300 flex justify-center text-5xl text-purple-500 items-center">Gambar</h2>
                    <img src={Gambar4} alt="kucing hiu" className="bg-orange-300 h-64 w-64 border-8 mt-3 border-amber-200" />
                </div>
            </div>

            {/* GRID BARIS KEDUA */}
            <div className="grid grid-cols-4 gap-6">
                <div className="flex flex-col mb-2">
                    <h2 className="bg-amber-300 flex justify-center text-5xl text-purple-500 items-center">Gambar</h2>
                    <img src={Gambar5} alt="kucing hiu" className="bg-orange-300 h-64 w-64 border-8 mt-3 border-amber-200" />
                </div>

                <div className="flex flex-col mb-2">
                    <h2 className="bg-amber-300 flex justify-center text-5xl text-purple-500 items-center">Gambar</h2>
                    <img src={Gambar6} alt="kucing hiu" className="bg-orange-300 h-64 w-64 border-8 mt-3 border-amber-200" />
                </div>

                <div className="flex flex-col mb-2">
                    <h2 className="bg-amber-300 flex justify-center text-5xl text-purple-500 items-center">Gambar</h2>
                    <img src={Gambar7} alt="kucing hiu" className="bg-orange-300 h-64 w-64 border-8 mt-3 border-amber-200" />
                </div>

                <div className="flex flex-col mb-2">
                    <h2 className="bg-amber-300 flex justify-center text-5xl text-purple-500 items-center">Gambar</h2>
                    <img src={Gambar8} alt="kucing hiu" className="bg-orange-300 h-64 w-64 border-8 mt-3 border-amber-200" />
                </div>
            </div>
        </div>
    )
}
