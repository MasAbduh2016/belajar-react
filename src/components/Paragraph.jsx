export default function Paragraph (props) {

    return (
        <div className="bg-lime-300 text-center font-bold m-7 rounded-full p-9  border-yellow-200  border-8 shadow-[0_35px_35px_rgba(0,0,0,0.25) ]">
            <h1 className="text-2xl text-yellow-600 text-center font-serif">Halo,{props.name}</h1>
        </div>
    )


}