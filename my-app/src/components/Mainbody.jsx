import React from "react";
import Card from "./Card";



function MainBody() {
    return (
<div className="flex-grow p-4 flex flex-nowrap gap-10 items-center bg-gray-100">
            <Card
                link="https://via.placeholder.com/150"
                title="Card Title 1"
                description="This is a description for Card 1."
            />
            <Card
                link="https://via.placeholder.com/150"
                title="Card Title 2"
                description="This is a description for Card 2."
            />
            <Card
                link="https://via.placeholder.com/150"
                title="Card Title 3"
                description="This is a description for Card 3."
            />
            <Card
                link="https://via.placeholder.com/150"
                title="Card Title 4"
                description="This is a description for Card 4."
            />

        </div>
    );
}
export default MainBody;