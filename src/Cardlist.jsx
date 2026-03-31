import cards from "../data/cardData";
import Card from "./Card";

function Cardlist () {
    return (
        <div className="card-list">
            {cards.map((card) => (
                <Card key={card.id} title={card.title} description={card.description} image={card.image}  />
            ))}x
        </div>
    );
}
 export default Cardlist;