export default function Card({name,email}) {
    return <div className="flex flex-col gap-5">
{name && <p className="text-xl text-gray-800">{name}</p>}
{email && <p className="text-lg  text-gray-800">{email}</p>}
    </div>
}