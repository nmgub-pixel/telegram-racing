let position = 0;
const car = document.getElementById("car");
const gas = document.getElementById("gasBtn");

gas.onclick = () => {
    const speed = Math.floor(Math.random() * 20) + 5;
    position += speed;

    if (position >= 250) {
        car.style.left = "250px";
        setTimeout(() => {
            alert("🥇 Победа!");
            position = 0;
            car.style.left = "0px";
        }, 150);
    } else {
        car.style.left = position + "px";
    }
};
