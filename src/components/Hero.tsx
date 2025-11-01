import React from "react";

const globalStyles = `
    @keyframes blink-caret {
        from, to { border-color: transparent }
        50% { border-color: white; }
    }
`;

const TypingIntro: React.FC<{ text: string }> = ({ text }) => {
    const [displayedText, setDisplayedText] = React.useState('');
    const [isTyping, setIsTyping] = React.useState(true);

    React.useEffect(() => {
        let i = 0;
        
        const typingInterval = setInterval(() => {
            if (i < text.length) {
                setDisplayedText((prev) => prev + text.charAt(i));
                i++;
            } else {
                clearInterval(typingInterval);
                setIsTyping(false);
            }
        }, 15); 

        return () => clearInterval(typingInterval);

    }, [text]); 

    return React.createElement(
        "p",
        {
            // ADDED: aria-live="polite" for screen reader accessibility
            className: "text-lg md:text-xl max-w-4xl leading-relaxed mt-4 mb-8 rounded-lg mx-auto",
            "aria-live": "polite", 
            style: { 
                color: "rgba(255, 255, 255, 0.95)",
                backgroundColor: "rgba(40, 40, 40, 0.9)", 
                padding: "1.5rem", 
            }
        },
        displayedText,
        React.createElement("span", { 
            className: "typing-cursor",
            style: { 
                borderRight: '0.15em solid white',
                animation: isTyping ? 'blink-caret .75s step-end infinite' : 'none'
            }
        })
    );
}

export default function Hero() {
    const imageSource = "Jan.jpg"; 
    const introductionText = "Hi! I'm Bande Numer Jan T, a passionate aspiring web developer and student. As a long-time gamer, I've always loved solving complex systems and mastering new mechanics. Now, I channel that same drive into coding, turning design ideas into clean, practical digital solutions. I'm currently focused on mastering modern front-end development, specifically enjoying the power of React to build the kind of smooth, interactive experiences that I appreciate in my favorite games. Welcome to my portfolio—take a look at the projects I'm building as I level up my skills!";

    const poemByShibani = `
    There is a time when we all get tired Running around and completing all that matters.
    Position and money is all we desire,
    Forgetting the true sense of life which now hardly matters.
    I work smart but forgot to work hard, shortcuts is the thing which never last
    Working hardly is never appreciated yet we hope for increments and promotions forgetting everything that matters.
    When we can't achieve it we crib
    When we get it we still crib
    Y is the world forgetting smart work is appreciated but hard work is never depreciated.
    
    Sooner or later in my life I will be acknowledge through my work as hard work pays off and smart work fades off.
    `;

    const profilePicture = React.createElement(
        "img",
        {
            src: imageSource,
            alt: "Profile picture",
            // CHANGES: 
            // 1. Increased size from w-40/h-40 to w-48/h-48.
            // 2. Reverted to object-cover to eliminate black bars.
            className: "w-48 h-48 rounded-full mx-auto object-cover border-8 border-yellow-500 shadow-lg mb-4 p-1",
            onError: (e: React.SyntheticEvent<HTMLImageElement, Event>) => { 
                const target = e.target as HTMLImageElement;
                target.onerror = null; 
                target.src="https://placehold.co/160x160/333333/FFFFFF?text=PIC";
            },
        }
    );

    const poemQuote = React.createElement(
        "blockquote",
        {
            className: "mt-6 mb-8 border-l-4 border-yellow-500 pl-10 italic max-w-4xl mx-auto text-left", 
            style: { 
                color: "#f39c12", 
                fontSize: "0.95rem", 
            }
        },
        React.createElement(
            "p", 
            // ADDED: whitespace-pre-wrap to respect the line breaks in the poemByShibani string
            { className: "whitespace-pre-wrap" }, 
            poemByShibani
        ),
        React.createElement(
            "footer", 
            { className: "mt-2 text-sm not-italic font-medium text-white" }, 
            "— Shibani Thomas")
    );

    const primaryHeading = React.createElement(
        "h1",
        { 
            className: "text-4xl md:text-5xl font-extrabold mt-4 mb-4 text-white text-center" 
        },
        "RYUUJIFLARE"
    );

    const typingParagraph = React.createElement(TypingIntro, { text: introductionText });


    return React.createElement(
        "section",
        { className: "py-12 md:py-16 w-full max-w-5xl px-6 mx-auto flex flex-col items-center" },
        React.createElement("style", null, globalStyles),
        primaryHeading,
        poemQuote,
        profilePicture,
        typingParagraph
    );
}
