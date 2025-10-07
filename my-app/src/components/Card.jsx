import star from "../assets/Star-empty.png"

function Card({ link, title, description }) {
    return (
        <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
            <img src={link} alt={title} className="w-full h-48 object-cover mb-4 rounded" />
            <div className="">
                <p className="text-md text-gray-400">category</p>
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <div className="stars flex"><img src={star} alt="" className="h-6" /><img src={star} alt="" className="h-6" /><img src={star} alt="" className="h-6" /><img src={star} alt="" className="h-6" /><img src={star} alt="" className="h-6" /></div>
            <p className="text-gray-700 ">{description}</p>
            </div></div>
    );
}

export default Card;
