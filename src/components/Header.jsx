export default function Header({ onClear }) {
return (
<header className="bg-gradient-to-r from-brand-600 to-blue-700 text-gray-800">
    <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-5">
        <h1 className="text-2xl font-bold tracking-tight ">TaskSpark</h1>
        <button className=" hover:bg-white/20" onClick={onClear}>
            Limpar tudo
         </button>
        </div>
    </header>
    )
}