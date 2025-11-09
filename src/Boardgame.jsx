import "./index.css"
import oneTasks from "./assets/tasks/oneTasks"
import twoThreeTasks from "./assets/tasks/twoThreeTasks"
import fourTasks from "./assets/tasks/fourTasks"
import fiveSixTasks from "./assets/tasks/fiveSixTasks"
import extraTasks from "./assets/tasks/extraTasks"
import diceOne from "./assets/pics/one.png"
import diceTwo from "./assets/pics/two.png"
import diceThree from "./assets/pics/three.png"
import diceFour from "./assets/pics/four.png"
import diceFive from "./assets/pics/five.png"
import diceSix from "./assets/pics/six.png"
import superThree from "./assets/pics/superthree.png"
import darkBeer from "./assets/pics/darkbeer.png"
import lightBeer from "./assets/pics/lightbeer.png"
import book1 from "./assets/pics/book.png"
import book2 from "./assets/pics/book-borderless.png"
import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"

export default function Boardgame() {
    const [diceImage, setDiceImage] = useState(diceOne)
    const [taskName, setTaskName] = useState("")
    const [taskDescription, setTaskDescription] = useState("")
    const [isDarkTheme, setIsDarkTheme] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        const savedTheme = localStorage.getItem("preferredTheme")
        if (savedTheme) {
            setIsDarkTheme(savedTheme === "dark")
            document.body.classList.toggle("dark-theme", savedTheme === "dark")
        }
    }, [])

    function toggleTheme() {
        const newTheme = !isDarkTheme
        setIsDarkTheme(newTheme)
        document.body.classList.toggle("dark-theme", newTheme)
        localStorage.setItem("preferredTheme", newTheme ? "dark" : "light")
    }

    function goToRules() {
        navigate("/rules")
    }
    
    async function rollDice() {
        const dice = Math.floor(Math.random() * 19) + 1;
        
        if (dice > 0 && dice < 4) {
            setDiceImage(diceOne);
            await new Promise(resolve => setTimeout(resolve, 0));
            const randomTask = oneTasks[Math.floor(Math.random() * oneTasks.length)];
            setTaskName(randomTask.taskName);
            setTaskDescription(randomTask.taskDescription);
        } else if (dice > 3 && dice < 7) {
            setDiceImage(diceTwo);
            await new Promise(resolve => setTimeout(resolve, 0));
            const randomTask = twoThreeTasks[Math.floor(Math.random() * twoThreeTasks.length)];
            setTaskName(randomTask.taskName);
            setTaskDescription(randomTask.taskDescription);
        } else if (dice > 6 && dice < 10) {
            setDiceImage(diceThree);
            await new Promise(resolve => setTimeout(resolve, 0));
            const randomTask = twoThreeTasks[Math.floor(Math.random() * twoThreeTasks.length)];
            setTaskName(randomTask.taskName);
            setTaskDescription(randomTask.taskDescription);
        } else if (dice > 9 && dice < 13) {
            setDiceImage(diceFour);
            await new Promise(resolve => setTimeout(resolve, 0));
            const randomTask = fourTasks[Math.floor(Math.random() * fourTasks.length)];
            setTaskName(randomTask.taskName);
            setTaskDescription(randomTask.taskDescription);
        } else if (dice > 12 && dice < 16) {
            setDiceImage(diceFive);
            await new Promise(resolve => setTimeout(resolve, 0));
            const randomTask = fiveSixTasks[Math.floor(Math.random() * fiveSixTasks.length)];
            setTaskName(randomTask.taskName);
            setTaskDescription(randomTask.taskDescription);
        } else if (dice > 15 && dice < 19) {
            setDiceImage(diceSix);
            await new Promise(resolve => setTimeout(resolve, 0));
            const randomTask = fiveSixTasks[Math.floor(Math.random() * fiveSixTasks.length)];
            setTaskName(randomTask.taskName);
            setTaskDescription(randomTask.taskDescription);
        } else if (dice === 19) {
            setDiceImage(superThree);
            await new Promise(resolve => setTimeout(resolve, 0));
            const randomTask = extraTasks[Math.floor(Math.random() * extraTasks.length)];
            setTaskName(randomTask.taskName);
            setTaskDescription(randomTask.taskDescription);
        }
    }

    return (
        <>
        <div id="boardgame-container">
            <div id="buttons-container">
                <button id="dark-light-theme" onClick={toggleTheme}><img src={isDarkTheme ? lightBeer : darkBeer}/></button>
                <button id="rolldice" onClick={() => rollDice()}>БРОСИТЬ КУБИК</button>
                <button id="rules" onClick={goToRules}><img src={book1}/></button>
            </div>
            <div id="dice-container">
                <img src={diceImage}/>
            </div>
            <div id="task-name">{taskName}</div>
            <div id="task-description">{taskDescription}</div>
        </div>
        </>
    )
}