// ================= ENHANCED CHATBOT FOR R.ANUPRAHBA =================
const chatbot = document.getElementById("chatbot");
const toggleBtn = document.getElementById("chatbot-toggle");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBody = document.getElementById("chatbot-body");

// Contact form
const contactForm = document.getElementById("contact-form");

// Conversation state and memory
const conversationState = {
  userName: null,
  lastTopic: null,
  conversationDepth: 0,
  mood: "neutral"
};

// Conversation memory
let conversationMemory = [];

// Open / Close chatbot
toggleBtn.addEventListener("click", () => {
  chatbot.style.display = chatbot.style.display === "flex" ? "none" : "flex";
  if (chatbot.style.display === "flex") {
    userInput.focus();
  }
});

// ================= ENHANCED RESPONSE SYSTEM FOR R.ANUPRAHBA =================
function getDeepResponse(message) {
  const msg = message.toLowerCase().trim();
  const now = new Date();
  const time = now.getHours();
  const greeting = time < 12 ? "Good morning" : time < 18 ? "Good afternoon" : "Good evening";

  // Store user message in memory
  conversationMemory.push({
    user: message,
    timestamp: now.toISOString(),
    context: { ...conversationState }
  });

  // Check for introduction/name
  if (msg.includes("my name is") || msg.includes("i am") || msg.includes("i'm")) {
    const nameMatch = msg.match(/(?:my name is|i am|i'm) (\w+)/i);
    if (nameMatch && nameMatch[1]) {
      conversationState.userName = nameMatch[1];
      return `Nice to meet you, ${conversationState.userName}! I'm R.Anuprabha, a passionate programmer and tech enthusiast. What would you like to know about me? You can ask about my skills, projects, or achievements.`;
    }
  }

  // Personalized greeting if we know the name
  if ((msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) && conversationState.userName) {
    conversationState.conversationDepth++;
    return `${greeting} ${conversationState.userName}! 👋 I'm R.Anuprabha, glad to connect with you. What aspect of my journey interests you today? We could discuss programming, competitions, or my academic pursuits.`;
  }

  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
    return `${greeting}! 👋 I'm R.Anuprabha, your interactive portfolio assistant. Before we dive in, may I know your name? Or you can jump right in and ask about my skills, achievements, or projects!`;
  }

  // Skills - Deep version for R.Anuprabha
  if (msg.includes("skill") || msg.includes("what can you do") || msg.includes("technolog")) {
    conversationState.lastTopic = "skills";
    conversationState.conversationDepth++;
    
    const followUps = [
      "I'd love to discuss any of these programming skills in more depth. Which language or concept interests you most?",
      "Each of these skills represents my journey in competitive programming and development. Would you like me to elaborate on any specific area?",
      "These skills form the foundation of my technical capabilities. What aspect would you like to explore further?"
    ];
    
    const baseResponse = `I have developed strong programming skills through practice and competition:\n\n` +
      `Programming Languages: C, C++, Python, Java\n` +
      `Competitive Programming: Data Structures & Algorithms, Problem Solving\n` +
      `Web Development: HTML, CSS, JavaScript (Learning)\n` +
      `Academic Foundation: Mathematics, Physics, Computer Science\n` +
      `Tools: VS Code, CodeChef, HackerRank, LeetCode\n\n` +
      `${followUps[conversationState.conversationDepth % followUps.length]}`;
    
    return baseResponse;
  }

  // Education - Updated for R.Anuprabha
  if (msg.includes("education") || msg.includes("degree") || msg.includes("college") || msg.includes("school")) {
    conversationState.lastTopic = "education";
    conversationState.conversationDepth++;
    
    return `My educational journey:\n\n` +
      `B.E Computer Science and Engineering\n` +
      `   RMK Engineering College (2023-2027)\n` +
      `   Current CGPA: 9.2\n\n` +
      `Higher Secondary Education\n` +
      `   Velammal Matriculation Higher Secondary School\n` +
      `   Percentage: 91%\n\n` +
      `SSLC\n` +
      `   Velammal Matriculation Higher Secondary School\n` +
      `   Percentage: 91%\n\n` +
      `My strong academic record reflects my dedication to learning and excellence.`;
  }

  // Achievements - Updated for R.Anuprabha
  if (msg.includes("achievement") || msg.includes("accomplishment") || msg.includes("award") || msg.includes("rank")) {
    conversationState.lastTopic = "achievements";
    conversationState.conversationDepth++;
    
    const achievements = [
      {
        title: "CodeChef Competition",
        desc: "Achieved impressive rankings in multiple CodeChef contests",
        detail: "Consistently ranked among top performers in competitive programming challenges",
        impact: "Demonstrated strong problem-solving skills and algorithmic thinking"
      },
      {
        title: "HackerRank Certifications",
        desc: "Earned multiple skill badges and certifications",
        detail: "Python (5-star), Problem Solving, C++ proficiency badges",
        impact: "Validated programming skills through industry-recognized platforms"
      },
      {
        title: "School Level Excellence",
        desc: "Consistent academic excellence throughout schooling",
        detail: "Maintained above 90% in all major examinations",
        impact: "Built strong foundation in logical thinking and mathematics"
      }
    ];
    
    const currentAchievement = achievements[conversationState.conversationDepth % achievements.length];
    
    return `I'm proud of several accomplishments:\n\n` +
      `${currentAchievement.title}\n` +
      `Description: ${currentAchievement.desc}\n` +
      `Details: ${currentAchievement.detail}\n` +
      `Impact: ${currentAchievement.impact}\n\n` +
      `Would you like to know more about this achievement, or hear about another one?`;
  }

  // Projects - Updated for R.Anuprabha
  if (msg.includes("project") || msg.includes("work") || msg.includes("portfolio") || msg.includes("build")) {
    conversationState.lastTopic = "projects";
    conversationState.conversationDepth++;
    
    const projects = [
      {
        name: "Algorithm Visualizer",
        desc: "Interactive tool to visualize sorting and searching algorithms",
        tech: "C++, Graphics Library, Data Structures",
        purpose: "Help students understand algorithm behavior visually"
      },
      {
        name: "Competitive Programming Solutions",
        desc: "Collection of optimized solutions for CodeChef and HackerRank problems",
        tech: "C++, Python, Algorithm Optimization",
        purpose: "Practice and improve problem-solving efficiency"
      },
      {
        name: "Student Performance Analyzer",
        desc: "System to analyze and predict student academic performance",
        tech: "Python, Data Analysis, Basic Machine Learning",
        purpose: "Apply programming skills to educational analytics"
      }
    ];
    
    const randomProject = projects[conversationState.conversationDepth % projects.length];
    
    return `I've been working on several programming projects. Here's one:\n\n` +
      `${randomProject.name}\n` +
      `Description: ${randomProject.desc}\n` +
      `Technologies: ${randomProject.tech}\n` +
      `Purpose: ${randomProject.purpose}\n\n` +
      `Would you like to know more about this project, or hear about another one?`;
  }

  // Competitive Programming - Special for R.Anuprabha
  if (msg.includes("competitive") || msg.includes("codechef") || msg.includes("hackerrank") || msg.includes("leetcode")) {
    conversationState.lastTopic = "competitive";
    conversationState.conversationDepth++;
    
    const insights = [
      "Competitive programming taught me how to think algorithmically and optimize solutions under time constraints.",
      "Through platforms like CodeChef and HackerRank, I've learned to break down complex problems into manageable steps.",
      "Each competition is a learning opportunity that improves my logical thinking and coding efficiency."
    ];
    
    return `Competitive programming is one of my passions:\n\n` +
      `Active Platforms: CodeChef, HackerRank, LeetCode\n` +
      `Focus Areas: Data Structures, Algorithms, Optimization\n` +
      `Achievements: Consistent rankings in contests\n` +
      `Skills Developed: Problem-solving, Time complexity analysis, Debugging\n\n` +
      `${insights[conversationState.conversationDepth % insights.length]}\n\n` +
      `What aspect of competitive programming interests you most?`;
  }

  // Contact - Updated for R.Anuprabha
  if (msg.includes("contact") || msg.includes("email") || msg.includes("reach") || msg.includes("connect")) {
    conversationState.lastTopic = "contact";
    
    return `I'd love to connect!\n\n` +
      `Email: ranuprabha0609@gmail.com\n` +
      `Location: Chennai, Tamil Nadu\n` +
      `Interests: Programming discussions, project collaborations, tech learning\n` +
      `Response Time: Usually within 24 hours\n\n` +
      `Is there a specific topic or opportunity you'd like to discuss?`;
  }

  // About me - Updated for R.Anuprabha
  if (msg.includes("about") && !msg.includes("skill") && !msg.includes("project")) {
    conversationState.lastTopic = "about";
    conversationState.conversationDepth++;
    
    return `I'm R.Anuprabha, a passionate Computer Science Engineering student at RMK Engineering College. \n\n` +
      `My journey is fueled by curiosity and dedication to programming excellence. \n\n` +
      `I thrive on solving complex problems through code and continuously expanding my technical knowledge through competitive programming and hands-on projects.`;
  }

  // C/C++ specific - Updated for R.Anuprabha
  if (msg.includes("c++") || msg.includes("c program")) {
    return `C++ is my primary programming language for competitive coding!\n\n` +
      `I use C++ for:\n` +
      `Competitive programming competitions\n` +
      `Algorithm implementation and optimization\n` +
      `Data structures development\n` +
      `Problem-solving challenges\n\n` +
      `Its efficiency and STL library make it perfect for time-sensitive programming challenges.`;
  }

  // Python specific
  if (msg.includes("python")) {
    return `Python is my go-to for versatile programming!\n\n` +
      `I use Python for:\n` +
      `Data analysis and visualization\n` +
      `Algorithm prototyping\n` +
      `Automation scripts\n` +
      `Learning machine learning concepts\n\n` +
      `Its simplicity and powerful libraries help me explore various programming domains.`;
  }

  // Goals/Aspirations
  if (msg.includes("goal") || msg.includes("aspiration") || msg.includes("future") || msg.includes("dream")) {
    conversationState.conversationDepth++;
    return "I aspire to become an expert software engineer and competitive programmer. My goals include contributing to open-source projects, excelling in programming competitions, and building innovative solutions to real-world problems. I'm particularly interested in algorithm design and software development roles.";
  }

  // Study techniques/Learning approach
  if (msg.includes("study") || msg.includes("learn") || msg.includes("practice") || msg.includes("improve")) {
    return "I believe in consistent practice and learning. My approach includes:\nDaily coding practice on competitive platforms\nAnalyzing and learning from optimal solutions\nBuilding projects to apply theoretical knowledge\nParticipating in coding contests to test skills under pressure\nCollaborating with peers for knowledge sharing";
  }

  // College life/Experience
  if (msg.includes("college") || msg.includes("campus") || msg.includes("engineering") || msg.includes("rmk")) {
    return "My engineering journey at RMK Engineering College has been enriching. I'm actively involved in:\nProgramming club activities\nTechnical workshops and seminars\nPeer learning sessions\nAcademic projects and research\nCampus coding competitions\nThe environment fosters both technical growth and personal development.";
  }

  // Follow-up questions based on last topic
  if (msg.includes("why") || msg.includes("how") || msg.includes("tell me more") || msg.includes("explain")) {
    if (conversationState.lastTopic === "skills") {
      const deepSkills = [
        "My skill development focuses on practical application. I believe in mastering fundamental concepts before exploring advanced topics, which is why I emphasize data structures and algorithms.",
        "Programming is about problem-solving, not just syntax. I focus on developing logical thinking and optimization skills that apply across all programming languages.",
        "Each programming language teaches different paradigms. C++ gives me low-level control, Python offers rapid prototyping, and Java introduces object-oriented principles."
      ];
      return deepSkills[Math.floor(Math.random() * deepSkills.length)];
    }
    
    if (conversationState.lastTopic === "achievements") {
      const achievementInsights = [
        "Achievements are milestones in the learning journey. Each competition ranking or certification represents hours of practice and dedication to improvement.",
        "What matters most isn't just the achievement itself, but the growth that happens during the process of working toward it."
      ];
      return achievementInsights[Math.floor(Math.random() * achievementInsights.length)];
    }

    if (conversationState.lastTopic === "competitive") {
      return "Competitive programming isn't just about winning. It's about:\nDeveloping systematic problem-solving approaches\nLearning to work under time pressure\nUnderstanding algorithmic efficiency\nBuilding resilience through challenging problems\nGrowing a network of like-minded programmers";
    }
  }

  // Personal interests
  if (msg.includes("hobby") || msg.includes("interest") || msg.includes("passion") || msg.includes("enjoy")) {
    return "Beyond programming, I enjoy:\nSolving mathematical puzzles and brain teasers\nReading tech blogs and programming tutorials\nParticipating in coding marathons\nExploring new programming paradigms\nMentoring peers in programming concepts\nThese activities complement my technical growth and keep me motivated.";
  }

  if (msg.includes("thank") || msg.includes("thanks")) {
    return conversationState.userName ? 
      `You're very welcome, ${conversationState.userName}! I've enjoyed our conversation. Is there anything else you'd like to know about my programming journey?` :
      `You're welcome! I'm here to help you learn about my technical background. What else would you like to discuss?`;
  }

  if (msg.includes("bye") || msg.includes("goodbye") || msg.includes("see you")) {
    return conversationState.userName ?
      `Goodbye, ${conversationState.userName}! It was great chatting with you. Feel free to return anytime you have more questions. Happy coding!` :
      `Goodbye! Thanks for stopping by. Don't hesitate to return if you have more questions. Have a wonderful day!`;
  }

  // Default response with context awareness
  const defaultResponses = [
    `That's interesting! Based on our conversation, you might be curious about my ${conversationState.lastTopic || "programming skills or achievements"}. Could you tell me more about what you're looking for?`,
    `I appreciate your message! To make our conversation more meaningful, could you tell me what aspect of my programming journey you're most curious about?`,
    `I'd love to help you with that! Could you elaborate a bit more? Or perhaps you'd like to know about my ${conversationState.lastTopic || "competitive programming experience or projects"}?`,
    `Thank you for sharing! To better assist you, are you interested in technical skills, academic achievements, or coding projects?`,
    `I'm here to discuss my programming journey and experiences. What specifically would you like to dive deeper into?`
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// ================= SEND MESSAGE =================
function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  // User message
  const userMsg = document.createElement("div");
  userMsg.className = "user-msg";
  userMsg.textContent = message;
  chatBody.appendChild(userMsg);

  // Clear input
  userInput.value = "";

  // Bot is typing indicator
  const typingIndicator = document.createElement("div");
  typingIndicator.className = "bot-msg typing";
  typingIndicator.innerHTML = `<div class="typing-dots"><span></span><span></span><span></span></div>`;
  chatBody.appendChild(typingIndicator);
  chatBody.scrollTop = chatBody.scrollHeight;

  // Get response
  setTimeout(() => {
    chatBody.removeChild(typingIndicator);
    
    const botMsg = document.createElement("div");
    botMsg.className = "bot-msg";
    
    const response = getDeepResponse(message);
    botMsg.textContent = response;
    
    chatBody.appendChild(botMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 800 + Math.random() * 700); // Random delay for natural feel
}

// ================= CONTACT FORM HANDLING =================
if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = new FormData(this);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    
    // Simple validation
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }
    
    // Here you would normally send this to a server
    // For now, we'll just show a success message
    alert(`Thank you, ${name}! Your message has been received. I'll get back to you at ${email} soon.`);
    
    // Reset form
    this.reset();
  });
}

// ================= EVENTS =================
sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Focus input when chatbot opens
toggleBtn.addEventListener("click", () => {
  setTimeout(() => userInput.focus(), 100);
});

// ================= INITIAL GREETING =================
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    if (chatBody.children.length === 0) {
      const welcomeMsg = document.createElement("div");
      welcomeMsg.className = "bot-msg";
      const now = new Date();
      const hour = now.getHours();
      const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
      welcomeMsg.textContent = `${greeting}! I'm R.Anuprabha, a passionate Computer Science Engineering student and programmer. I'm here to discuss my skills, achievements, and programming journey. What would you like to explore first?`;
      chatBody.appendChild(welcomeMsg);
    }
  }, 1000);
});

// ================= PAGE LOAD FIX =================
window.onbeforeunload = () => {
  window.scrollTo(0, 0);
};

// ================= SMOOTH SCROLL =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});