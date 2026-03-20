import { getMonsters } from "https://monstyrslayr.github.io/msmTools/monsters.js";

const monsters = await getMonsters();

function shuffleArray(array)
{
    for (let i = array.length - 1; i > 0; i--)
    {
        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const shuffledMonsters = shuffleArray(monsters);
let index = 0;
let isDisabled = false;

function showMonsterInDiv(monster, isBlack = false)
{
    const daImg = document.getElementById("monsterImg");
    daImg.src = isBlack ? monster.portraitBlack : monster.portrait;

    const daName = document.getElementById("monsterName");
    daName.textContent = monster.name;

    const daBio = document.getElementById("monsterBio");
    daBio.textContent = monster.bio;
}

const flashingDuration = 1000;
const flashingSingle = 100;

function shuffleMonstersInDiv()
{
    const daDiv = document.getElementById("generatedMonster");

    const intervalId = setInterval(() =>
    {
        daDiv.classList.add("shuffling");
        showMonsterInDiv(monsters[Math.floor(monsters.length * Math.random())], true);
    }, flashingSingle);

    // show the final random image after flashing
    setTimeout(() =>
    {
        showMonsterInDiv(shuffledMonsters[index]);
        daDiv.classList.remove("shuffling");

        isDisabled = false;
        clearInterval(intervalId);
    }, flashingDuration);
}

function decrementMonster()
{
    if (index > 0 && !isDisabled)
    {
        isDisabled = true;
        index--;
        shuffleMonstersInDiv();
    }
}

function incrementMonster()
{
    if (index < shuffledMonsters.length && !isDisabled)
    {
        isDisabled = true;
        index++;
        shuffleMonstersInDiv();
    }
}

window.addEventListener("keydown", function(keyevent)
{
    if (["ArrowLeft", "ArrowRight"].includes(keyevent.code))
    {
        keyevent.preventDefault();
    }

    switch (keyevent.code)
    {
        case "ArrowLeft":
            decrementMonster();
            break;

        case "ArrowRight":
            incrementMonster();
            break;
    }
});

shuffleMonstersInDiv();

document.getElementById("leftArrow").addEventListener("click", function()
{
    decrementMonster();
});

document.getElementById("rightArrow").addEventListener("click", function()
{
    incrementMonster();
});
