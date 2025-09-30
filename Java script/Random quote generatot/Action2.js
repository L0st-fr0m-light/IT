const Quotes = document.getElementById("Quotes");
const btn = document.getElementById("btn");
const allquotes = [
    "If u don't take risks, you can't create a future!",
    "There's no shame in falling down! True shame is to not stand up again",
    "You yourself have to change first, or nothing will change for you",
    "If u don't like the hand that fate's dealt you with, then fight for a new one",
    "Don't be so quick to throw away your life. No matter how disgraceful or embarrassing it may be, you need to keep struggling to find your way out until the very end.",
    "If you don’t take risks, you can’t create a future.",
    "What are you so hesitant about? It’s your dream, isn’t it? It’s right in front of you, and you’re wavering? You gotta be reckless and take whatever you can!",
    "Push through the pain. Giving up hurts more.",
    "The strong should aid and protect the weak. Then, the weak will become strong, and they in turn will aid and protect those weaker than them. That is the law of nature.",
    "Hard work is worthless for those that don’t believe in themselves.",
    "The important thing is not how long you live. It’s what you accomplish with your life.",
    "It's quiet, but can you hear it? Little by little, the tides are changing, and the world with them.",
    "Sometimes you need a little wishful thinking to keep on living",
    "I guess, as long as I have life, all I can do is fight with all my might.",
    "When you give up, that’s when the game ends.",
    "You see, sometimes friends have to go away, but a part of them stays behind with you.",
    "All things change in a dynamic environment. Your effort to remain what you are is what limits you.",
    "You're gonna care what other people think and be someone you're not your whole life? You’re fine as you are. So, talk in your own words.",
    "You will never be able to love anybody else until you love yourself.",
    "When you hit the point of no return, that’s the moment it truly becomes a journey. If you can still turn back, it’s not really a journey.",
    "Dead people receive more flowers than living ones because regret is stronger than gratitude.",
    "Searching for someone to blame is such a pain.",
    "No matter how many weapons you have, no matter how great your technology might be, the world cannot live without love.",
    "If I hadn't met you, my life would've had no meaning. I'm glad that you and I were friends.",
    "There’s no future for people who worship the future, yet forget the past.",
    "Don't waste your time trying to play the good guy. No matter what debts you may owe, from the instant you find yourself on the battleground, both sides are evil.",
    "I don't know how I'll feel when I'm dead, but I won't regret the way I lived.",
    "The only ones who should kill are those who are prepared to be killed.",
    "A heart's a heavy burden.",
    "The scars you can't see are the hardest to heal.",
    "What good are dreams if all you do is work? There's more to life than hitting the books, you know.",
    "Hard work is worthless for those who don't believe in themselves.",
    "The night might seem endless right now, but I promise the morning will come again.",
    "Fear is not evil. It tells you what weakness is. And once you know your weakness, you can become stronger as well as kinder.",
    "If you don’t share someone’s pain, you can never understand them.",
    "The past is the past. We cannot indulge ourselves in memories and destroy the present.",
    "Mistakes are not shackles that halt one from stepping forward. Rather, they are that which sustain and grow one’s heart.",
]

const alrRead = []

function random() {

    if (allquotes.length === alrRead.length) {
        return "All quotes have been shown! Refresh the page to start over.";

    }
    
    let random;
    let attempts = 0;
    const maxAttempts = 50;
    
    do {
        const rndIndex = Math.floor(Math.random() * allquotes.length);
        random = allquotes[rndIndex];
        attempts++;
        
        if (attempts > maxAttempts) {
            for (const quote of allquotes) {
                if (!alrRead.includes(quote)) {
                    random = quote;
                    break;
                }
            }
            break;
        }
    } while (alrRead.includes(random));
    
    alrRead.push(random);
    return random;
}

btn.onclick = function() {
    const newQuote = random();
    Quotes.textContent = newQuote;
};