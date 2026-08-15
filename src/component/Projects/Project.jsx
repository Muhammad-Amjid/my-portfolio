import React from "react";
import "./Project.css";
import Card from "../Card/Card";

import todo from "../../assets/todo-app-mockup.png";
import fyp from "../../assets/fyp-management-mockup.png";
import gemini from "../../assets/gemini-ai-clone-mockup.png";
import hospital from "../../assets/hospital-management-mockup.png";
import foodpanda from "../../assets/foodpanda-clone-mockup.png";

function Project() {
    return (
        <div id="project">
            <h1 id="para">1+ YEAR EXPERIENCE IN PROJECTS</h1>

            <div className="slider">
                <Card title="FYP Management System" image={fyp} />
                <Card title="Gemini AI Clone" image={gemini} />
                <Card title="Hospital Management System" image={hospital} />
                <Card title="Foodpanda Clone Website" image={foodpanda} />
                <Card title="Todo App" image={todo} />
            </div>
        </div>
    );
}

export default Project;