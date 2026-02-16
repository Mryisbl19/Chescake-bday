/* 💌 Open Envelope */
function openEnvelope() {
    document.getElementById("envelope").style.display = "none";
    document.getElementById("scrapbook").style.display = "block";

    startTypewriter();
    startHearts();

    /* Stop hearts after 8 seconds */
    setTimeout(() => {
        clearInterval(heartInterval);
    }, 8000);
}

/* ✍️ Typewriter Message */

const text = `Happy 20th Birthday My Cheska!!
Twenty ka na nakskssksks I cannot. From Grade 11 plot twists hanggang nasa twenties era ka na now ang bilis ng panahon please (i’m like ur mom). Parang kailan lang every week may bagong ganap sa life mo tapos ngayon adult na ikaw.
Do you remember our grade 11 and grade 12 era natin na every time may issue sila about sus parang end of the world agad. As in full breakdown energy na nakakabwisit sila, and pinag uusapan natin ng paulit-ulit hanggang mawala yung inis natin, tapos ngayon when we talk about it super laugh na lang talaga. Na para bang tayo ang main character sa matyo sa dami ng problems.
Super ironic times so much so much… chaotic and oa so much pero grabe yung character development natin hays (sana sila rin lord plspslsp po). Ang daming realizations ang daming lessons na hindi natin inexpect matututunan that young. That season really built character. Look at you now upgraded version na ikaw hehehe. mas self aware na about sa worth pero hanggang ngayon pinag uusapan pa rin natin sila..
Those school years will always hit different kasi doon talaga tayo nag click and connectified. Dun tayo nag bond over many many chikahan, stress, overthinking and random existential talks na akala mo maffinish na ang world sa inis nilang dalawa. Lalo na nung inexclude nila tayo teh that was our last straw (gaga kasi sila).
Two years pa lang technically pero the friendship feels way longer than that. It does not feel rushed or pilit. It just makes sense. Even now na college na tayo and different schools na ang setting and iba na rin sched natin huhu. I will admit namiss kita nung una only cheret. I missed seeing you almost every day yung instant side comments mo yung tinginan pa lang gets na natin yung iniisip ng isa, my maingay na seatmate tapos my taga cram review kapag quizzes, my always ka-pair sa by pair, and my lovable hugable taga-kamot hehehe i miss u 
yes, I met new people. May new circles new classmates and new inis people. But if I am being honest wala pa ring ka level ng inis ko sau baks, miss na kita lspslspsl. The humor is different the conversations are different the energy is different. With you everything just flows. Walang effort but not in a careless way more like comfortable and secure kasi I know hindi mo ako ijjudge kahit nag n word ako
Kahit minsan na lang tayo magkita ngayon nothing feels off. Walang awkward gap walang kailangan habulin na closeness. We just talk and it is still the same. That kind of connection is rare and I do not take that lightly (pls wag rin ikaw)
Turning 20 is actually big. Twenties era is not just aesthetic it is responsibilities decisions boundaries and standards. And I can see you handling it differently now. Hindi na impulsive like before, medyo strategic na teh I love to see it. I am genuinely proud of how you move now. Less noise more focus more self respect. Please don’t feel pressured lagi ah, you will always do well, and I strongly believe na kayang-kaya mo ang everything!.
I hope your twenties bring you smarter choices bigger wins and the kind of peace na hindi mo kailangan ipaglaban everyday. More quiet success more soft life moments more confidence. You deserve stability and growth without unnecessary drama arcs every quarter.
i honestly don’t know where i’d be without you. you’ve been my safe place, my kakampi, and my constant through everything. thank you for all the laughs, late night talks, kalokohan, and even the silent moments when you just understood me without me saying a word.
seeing you grow into the person you are today makes me so proud. you deserve all the love, success, and happiness this life can give. i hope your 20s will be full of dreams coming true, new adventures, and memories we’ll look back on and laugh about someday.
I LOVE U SO MUCH HEHEHE!!
`;

let i = 0;

function startTypewriter() {
    const speed = 20;

    function type() {
        if (i < text.length) {
            document.getElementById("typeText").innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

/* 💜 Falling Hearts */

let heartInterval;

function startHearts() {
    heartInterval = setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💜";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 2) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);

    }, 300);
}
