export default function Button  () {
    const klikSaya = () => alert("kau mendapat secret")
    // event itu untuk mengambil nilai yang di ketik dan hasilnya di munculkan atau di tampilan
    const KetikSaya = (e) => console.log("kamu mengetik", e.target.value)
    return (
        <div>
            <button onClick={klikSaya} className="text-white bg-black p-4 rounded-5 shadow-xl/30">mau secret?? klik saya</button>
            <input type="text"  className="text-white bg-green-400 p-4 rounded-5 shadow-xl/30" onChange={KetikSaya} placeholder="ketik disini"/>
        </div>
    )
}