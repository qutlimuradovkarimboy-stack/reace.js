
function Card({ title, description, image }) {
  return (
    <div className="w-64 bg-white rounded-lg shadow-md p-4 text-center">
        <img className="w-full h-auto rounded-md" src={image} alt="Card image" />
        <h1>{title}</h1>
        <p>{description}</p>
        <button className="bg-gray-600 rounded-md py-2 px-4 text-white hover:bg-gray-700">Click me</button>
    </div>
  )
}

export default Card;