/* The cartoons, newest first. To publish a new one:
   1. add the picture to the main folder, named leoAIToons-30.jpg (and so on);
   2. copy a line below to the top of the list and change it.
   The first line is shown as the latest cartoon.

   n      number, which must match the file name
   title  shown under the picture and in the archive
   topic  work, life or robots (used by the archive buttons)
   text   the words in the cartoon: used by search, and read aloud to blind visitors
   size   optional width and height of the picture; stops the page jumping while it loads */
window.CARTOONS = [
  { n: 29, title: 'Wedding Gifts in Tokens', topic: 'robots', size: [1536, 1024], text: 'Two robots marry beside a sacred fire. A laptop shows the launch of AI Agents Matrimony, the premier matrimony platform for AI agents. Caption: Wedding gifts in the form of tokens only please.' },
  { n: 28, title: 'Memes and Pacman', topic: 'life', size: [1402, 1122], text: 'A young man at a laptop: “I use AI for generating memes and cartoons.” An older man at an old computer: “We did the same mistake of playing Pacman with our PCs.” Caption: AI is power. Use it meaningfully.' },
  { n: 27, title: 'No More Hair Dye', topic: 'life', size: [1402, 1122], text: 'A grey-haired man, then the same man with black hair: “I saved hundreds of dollars. I don’t buy hair dye anymore. ChatGPT fixes it.” Caption: Your ChatGPT subscription can do more than what you think.' },
  { n: 26, title: 'Choose Wisely', topic: 'life', size: [1402, 1122], text: 'A man asks a woman in a café: “Do you have Claude Pro or ChatGPT Pro subscription?” Caption: Choose your girlfriends wisely.' },
  { n: 25, title: 'I Don’t Use AI!', topic: 'work', size: [1402, 1122], text: 'An employee tells his angry manager: “Sir, I don’t use AI to draft my letters!” The letter ends: “ChatGPT: Are you fine with my draft or you want me to refine it further.”' },
  { n: 24, title: 'TL;DR', topic: 'life', size: [1402, 1122], text: 'A professor asks a class: “Are you one of the 99% of people who ask AI assistants questions but don’t have the patience to read the answers?” Students think: “TL;DR” and “I’ll ask again…”' },
  { n: 23, title: 'Prove Your Friendship', topic: 'life', size: [1402, 1122], text: 'Two friends on a park bench: “You shared your Netflix, Prime Video accounts with me. Now prove your friendship by sharing ChatGPT Go and Claude Pro accounts with me!” “????”' },
  { n: 22, title: 'From My Experience', topic: 'life', size: [1536, 1024], text: '2006, a trainer: “From my experience…” The class: “Let me check the Internet.” 2026, the same trainer: “From my experience…” The class: “Let me ask AI.” Caption: First we stopped listening to experience and started searching the Internet. Now we ask AI before we ask each other.' },
  { n: 21, title: 'Why Hire a Human?', topic: 'work', size: [1402, 1122], text: 'HR manager: “This job can be done by an AI Agent. Why you want to hire a human?” Business unit head: “I want somebody to yell at, criticize, correct, and transfer my failures!”' },
  { n: 20, title: '34 Skills', topic: 'work', size: [1402, 1122], text: 'HR manager: “Your résumé lists 34 skills.” Candidate: “Those are my Claude Skills.” HR manager: “I’m asking about your skills.” Candidate: “…”' },
  { n: 19, title: 'Old Habits', topic: 'life', size: [1402, 1122], text: 'An IT professional beside a bin marked Old Habits, full of social media logos: “Earlier I used to do FB, Twitter, Insta and Snapchat. Now I do ChatGPT, Copilot, Claude and Gemini.”' },
  { n: 18, title: 'In AI’s Style', topic: 'work', size: [1463, 1075], text: 'A man tears his hair at his desk: “Initially, I wanted AI to produce documents in my style. Now I am producing documents in AI’s style!!”' },
  { n: 17, title: 'Death by AI Reports', topic: 'work', size: [1196, 795], text: '2015, a presenter to a sleepy audience: Death by Powerpoint. 2026, to a horrified audience: Death by AI generated reports.' },
  { n: 16, title: 'Tokens Please!', topic: 'life', size: [1402, 1122], text: 'Beggars outside a data center, with a sign reading BPL: less than 100 tokens: “Tokens please! Bless you!” A man in a suit drops in a 1000 token coin. His briefcase reads: Ultra-rich. 1 B tokens.' },
  { n: 15, title: 'AI Detox', topic: 'life', size: [1402, 1122], text: 'An audience member asks a fitness coach: “What is an AI Detox?” “It’s about not using any AI tools for 24-hours.”' },
  { n: 14, title: 'What Is Self-Control?', topic: 'life', size: [1536, 1024], text: 'Motivation coach: “What is self-control?” Audience member: “Ability to control the temptation to reach out to AI when you can use your brain!”' },
  { n: 13, title: 'Use Responsibly', topic: 'life', size: [1122, 1402], text: 'A cigarette packet labelled Artificial Intelligence, holding chatbot, coding, image gen, data analysis, automation and translation. Warning: Excessive AI usage is injurious to brain. Use responsibly.' },
  { n: 12, title: 'Responsible AI', topic: 'robots', size: [1536, 1024], text: 'A man holds a page: “We use AI responsibly, and outputs are validated by experts.” A robot holds another: “We validate the irresponsible prompts by Human.”' },
  { n: 11, title: 'Too Inhuman!', topic: 'robots', size: [1536, 1024], text: 'Breaking news: AI agents are categorized as NHI, non-human identities. A sad robot thinks: “Non-Human Identity? Me? Too inhuman!”' },
  { n: 10, title: '100 Grams of Excel', topic: 'robots', size: [1536, 1024], text: 'A woman asks a robot beside a washing machine: “Get me 100 grams of Excel?” Robot: “100 grams of Microsoft Excel?” “No! Surf Excel.”' },
  { n: 9, title: 'How Replaceable Am I?', topic: 'work', size: [1536, 1024], text: 'An office worker wonders: “How replaceable is my current skill set?” A voice answers: “When you got this question rephrased by an AI, you are definitely replaceable!”' },
  { n: 8, title: 'Paternity Leave', topic: 'work', size: [1536, 1024], text: 'AI engineer: “Sir, my Agent has successfully delivered 5 more agents this morning!” HR manager: “You are not even married or in a relationship. Why do you need a paternity leave?”' },
  { n: 7, title: 'Developed, Tested, Rejected', topic: 'work', size: [1536, 1024], text: 'Software developer: “I developed software with AI.” Software tester: “I tested using AI.” End user: “I rejected it using AI.”' },
  { n: 6, title: 'What Is Mine Then?', topic: 'work', size: [1672, 941], text: 'Executives fight over a trophy marked AI Portfolio. CTO: “AI infrastructure is mine.” CIO: “AI Data is mine.” CISO: “AI Security is mine.” CAIO, from the side: “What is mine then?”' },
  { n: 5, title: 'April 2025, April 2026', topic: 'work', size: [1536, 1024], text: 'April 2025, a laughing executive: “Let’s fire 80% of developers. AI will do the job.” April 2026, the same executive, worried: “Let’s hire junior developers to save AI token cost.”' },
  { n: 4, title: 'I Did It with AI', topic: 'work', size: [1536, 1024], text: 'Customer, sales manager and CEO: “I did it with AI.” The reply: “I credited your salaries to AI.”' },
  { n: 3, title: 'I Lost 7 Kgs', topic: 'life', size: [1536, 1024], text: 'A smiling man with a protein shake: “I lost 7 Kgs.” A sad man with an empty wallet: “I lost $3000.”' },
  { n: 2, title: 'Not Mine!', topic: 'work', size: [1536, 1024], text: 'A newspaper reads: AI replaces jobs. A plumber, an electrician and a mechanic at work: “Not Mine!”' },
  { n: 1, title: 'I Use AI!', topic: 'work', size: [1536, 1024], text: 'A farmer asks a hen on a huge pile of eggs: “How you improved your productivity so much?” “I use AI!”' }
];
