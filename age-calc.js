// Step 1: Select HTML elements
const input = document.querySelector('.birth-date-input');  // the date picker
const button = document.querySelector('.claculate-age-button'); // the button
const display = document.querySelector('.age-result-display');  // where the result will show
/*
// Step 2: Add a click event to the button
button.addEventListener('click', function () {
    // Get the user's birth date value from the input
    const birthDateValue = input.value;

    // Check if the input is empty
    if (!birthDateValue) {
        display.innerHTML = "Please enter your birth date!";
        return; // stop the function if no date is entered
    }

    // Step 3: Convert the input (which is a string) into a Date object
    const birthDate = new Date(birthDateValue);

    // Step 4: Get today's date
    const today = new Date();

    // Step 5: Compute age difference in years
    let age = today.getFullYear() - birthDate.getFullYear();

    // Step 6: Adjust age if the birthday hasn't occurred yet this year
    const monthDifference = today.getMonth() - birthDate.getMonth();
    const dayDifference = today.getDate() - birthDate.getDate();

    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
        age--; // subtract 1 if birthday hasn't happened yet
    }

    // Step 7: Display the result
    display.textContent = `You are ${age} years old! 🎉`;
});
*/

button.addEventListener('click', function () {
    const birthDateValue = input.value;

    if (!birthDateValue) {
        display.innerHTML = "Please enter your birth date first!";
        return;
    }

    const birthDate = new Date(birthDateValue);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    const dayDifference = today.getDate() - birthDate.getDate();
    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
        age--;
    }

    if (age < 0) {
        display.innerHTML = " Time traveler, huh?";
        return;
    }

    // Round down to the nearest 2 years
    const ageGroup = Math.floor(age / 2) * 2;

    // Fun or funny messages every 2 years
    const funFacts = {
        0: "Fresh out of the oven! Someone pass the baby bottle!",
        2: " You’re still learning how to say 'mama' and 'wifi'.",
        4: " Crayons are your coding tools right now!",
        6: " School time! Don’t forget your snacks!",
        8: " You’re small but mighty. Probably a pro at cartoons!",
        10: "Harry Potter got his Hogwarts letter at your age!",
        12: " Tween alert! Music and mood swings loading...",
        14: " Probably scrolling TikTok and pretending to study.",
        16: " Sweet sixteen! Don’t drive too fast in life 😉",
        18: "Alexander the Great was conquering nations at your age!",
        20: " Spider-Man was bitten by a radioactive spider what’s your origin story?",
        22: " You’re either studying, hustling, or pretending to do both!",
        24: " You’re an adult but still Googling 'how to adult'.",
        26: " Building dreams or debugging them!",
        28: " Einstein was developing relativity... you’re developing caffeine dependency!",
        30: " Still in your prime! Like a boss in a game level.",
        32: " You understand life better... and naps are your reward.",
        34: " You say 'back pain' more often than 'LOL'.",
        36: " Adult unlocked: bills, jobs, and side quests.",
        38: " Neo was still figuring out the Matrix — you’re doing fine!",
        40: "Midlife? More like mid-adventure!",
        42: "The answer to life, universe, and everything!",
        44: " You could totally be the mentor character in a movie now.",
        46: " Coffee is no longer optional it’s a lifestyle.",
        48: " You’ve survived half a century of updates. Legendary!",
        50: " Thanos snapped his fingers at your age. Snap responsibly!",
        52: " Colonel Sanders was still perfecting KFC it’s never too late!",
        54: " You’ve got wisdom, style, and a good playlist.",
        56: " Still strong you probably know life’s cheat codes now.",
        58: "You can roast anyone with life experience alone.",
        60: "Officially in the ‘wise but cool’ category!",
        62: " Probably mentoring a new generation of heroes.",
        64: " You’ve seen the world go from cassette tapes to TikTok!",
        66: " Retirement goals? You’re still moving faster than your Wi-Fi!",
        68: " Sophisticated, sarcastic, and still sharp!",
        70: " Grandmaster level: unlocked.",
        72: " Inner peace achieved... or maybe just good back support.",
        74: "Veteran of life’s biggest boss battles.",
        76: " You have stories that should be in a movie.",
        78: " You know all the spoilers to life.",
        80: " You’re a living legend  the universe applauds you!",
        82: " Probably mentoring time travelers by now.",
        84: " At this point, time fears YOU.",
        86: " You’ve seen trends come, go, and come back again.",
        88: " You probably inspired a generation or two.",
        90: " You’ve witnessed centuries you’re living history!",
        92: " Probably still giving advice no one follows.",
        94: " You’re ancient and awesome where’s your magic staff?",
        96: " You’ve earned VIP seats in the Hall of Legends.",
        98: "You probably remember when memes were new.",
        100: " You’re officially timeless a walking myth!"
    };

    // Choose message
    const message = funFacts[ageGroup] || " You’re off the chart — truly one of a kind!";

    // Add a random “chat reaction” at the end
    const reactions = [
        "Nice age, I like it!",
        " You’re doing great!",
        " That’s awesome!",
        " Keep going, legend!",
        "Thanks for trying this out!",
        "Beep boop! Age calculated successfully!",
        " Stay happy and hydrated!",
        " Looking good for your age!",
        " You’re rocking it!",
        " Go treat yourself you deserve it!"
    ];

    const randomReaction = reactions[Math.floor(Math.random() * reactions.length)];

    display.innerHTML = `
    You are ${age} years old! <br>
    ${message}<br><br>
    <span style="font-size:16px; color:#555;">${randomReaction}</span>
  `;
});
