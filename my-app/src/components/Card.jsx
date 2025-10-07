

function Card({ link, title, description }) {
    return (
        <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
            <img src={link} alt={title} className="w-full h-48 object-cover mb-4 rounded" />
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <p className="text-gray-700">{description}</p>
        </div>
    );
}

export default Card;
