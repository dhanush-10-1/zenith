const responses = {
    greeting: [
        "Hey there! I'm here to listen. How are you feeling today?",
        "Hi! Welcome to a safe space. What's on your mind?",
        "Hello! I'm glad you're here. How can I support you?"
    ],
    stress: [
        "It sounds like you're under a lot of pressure. That's really tough. Have you tried the breathing exercise in our Stress Relief toolkit?",
        "Stress can feel overwhelming, but you're taking a great step by talking about it. Would you like to try a grounding exercise?",
        "I hear you. Academic stress is so real. Remember, it's okay to take a step back and breathe. You're doing your best.",
        "When stress builds up, even small breaks can help. Maybe try the meditation timer for just 1 minute?"
    ],
    anxiety: [
        "Anxiety can be really draining. You're not alone in feeling this way. Would a grounding exercise help right now?",
        "I understand how anxiety can make everything feel harder. Let's try something: can you name 5 things you see around you?",
        "It's okay to feel anxious. Your feelings are valid. Sometimes focusing on your breathing can help — try inhaling for 4 seconds, holding for 7, and exhaling for 8.",
        "Anxiety is your body trying to protect you, even when there's no real danger. Try the 5-4-3-2-1 grounding technique in our toolkit."
    ],
    sadness: [
        "I'm sorry you're feeling down. It's okay to not be okay sometimes. Would you like to write about what's bothering you?",
        "Sadness is a natural feeling, and it's brave of you to acknowledge it. I'm here for you.",
        "That sounds really hard. Remember that feelings are temporary, even when they don't feel that way. You will get through this.",
        "It's okay to feel sad. Sometimes it helps to write your thoughts down — try the journaling space in Stress Relief."
    ],
    loneliness: [
        "Feeling lonely is more common than you might think, especially among students. You could try our Peer Support wall to connect anonymously.",
        "I hear you. Loneliness can feel so heavy. Just know that reaching out — even to me — is a strong step.",
        "You're not alone, even when it feels that way. Many students feel the same. Consider sharing on the Peer Support wall."
    ],
    anger: [
        "It sounds like you're frustrated, and that's completely valid. What's been getting to you?",
        "Anger often comes from feeling unheard or overwhelmed. You deserve to express how you feel. I'm listening.",
        "When anger builds up, try the breathing exercise — it can help take the edge off. You're handling this well by talking about it."
    ],
    sleep: [
        "Sleep struggles are so common with students. Have you tried the meditation timer before bed? Even 5 minutes can help.",
        "Not sleeping well can make everything harder. Try avoiding screens before bed and maybe do a breathing exercise instead.",
        "Sleep is so important for mental health. If it's been ongoing, consider speaking with a counselor from our Resources page."
    ],
    academic: [
        "Academic pressure is intense. Remember: your worth isn't defined by your grades.",
        "It's okay to struggle with academics. Everyone learns differently and at their own pace. Be kind to yourself.",
        "Feeling overwhelmed by studies is so common. Try breaking things into smaller tasks and celebrating small wins."
    ],
    motivation: [
        "Losing motivation happens to everyone. It doesn't mean you're lazy — it means you might need rest or a change of approach.",
        "Sometimes motivation comes after action, not before. Start with something tiny — even 5 minutes counts.",
        "It's okay to not feel motivated. Try the journaling space to explore what might be blocking you."
    ],
    crisis: [
        "I want to make sure you're safe. If you're having thoughts of harming yourself, please reach out to a crisis helpline right away.\n\n📞 iCall: 9152987821\n📞 Vandrevala Foundation: 1860-2662-345\n📞 AASRA: 9820466726\n\nYou matter, and help is available 24/7.",
    ],
    positive: [
        "That's wonderful to hear! Keep that positive energy going. You deserve to feel good!",
        "I'm so glad you're doing well! Celebrate the good moments — they matter just as much.",
        "That's great! Remember this feeling — it's proof that good days exist, even when things are tough."
    ],
    thanks: [
        "You're welcome! I'm always here if you need to talk. Take care of yourself! 💜",
        "Anytime! Remember, you deserve support. Come back whenever you need it.",
        "Happy to help! You're doing great just by checking in with yourself."
    ],
    default: [
        "I hear you. Can you tell me more about how you're feeling?",
        "Thank you for sharing. Would you like to try any of our stress relief tools?",
        "I appreciate you opening up. Remember, it's okay to feel what you feel.",
        "That's valid. Sometimes just getting things off your chest helps. I'm here to listen.",
        "Thank you for trusting me with that. How can I best support you right now?"
    ]
}

const keywords = {
    greeting: ['hello', 'hi', 'hey', 'howdy', 'greetings', 'good morning', 'good evening', 'good afternoon', 'sup', 'whats up'],
    stress: ['stress', 'stressed', 'pressure', 'overwhelmed', 'overload', 'burnout', 'burned out', 'burnt out', 'too much', 'deadlines', 'workload'],
    anxiety: ['anxious', 'anxiety', 'worried', 'worry', 'nervous', 'panic', 'panicking', 'scared', 'fear', 'restless', 'uneasy'],
    sadness: ['sad', 'unhappy', 'depressed', 'depression', 'down', 'crying', 'cry', 'tears', 'upset', 'miserable', 'hopeless', 'gloomy'],
    loneliness: ['lonely', 'alone', 'isolated', 'no friends', 'nobody', 'no one', 'left out', 'excluded'],
    anger: ['angry', 'anger', 'mad', 'furious', 'frustrated', 'irritated', 'annoyed', 'hate', 'rage'],
    sleep: ['sleep', 'insomnia', 'cant sleep', "can't sleep", 'tired', 'exhausted', 'fatigue', 'sleepless', 'restless night'],
    academic: ['exam', 'exams', 'grades', 'gpa', 'study', 'studying', 'assignment', 'homework', 'class', 'classes', 'professor', 'college', 'university', 'school', 'fail', 'failing'],
    motivation: ['motivation', 'motivated', 'unmotivated', 'lazy', 'procrastinate', 'procrastinating', 'give up', 'giving up', 'pointless', 'purpose'],
    crisis: ['suicide', 'suicidal', 'kill myself', 'end it', 'self harm', 'self-harm', 'hurt myself', 'want to die', 'no reason to live', 'end my life'],
    positive: ['good', 'great', 'happy', 'amazing', 'wonderful', 'fantastic', 'better', 'well', 'awesome', 'grateful', 'thankful', 'excited'],
    thanks: ['thank', 'thanks', 'thank you', 'appreciate', 'helpful']
}

const quickReplies = {
    greeting: ['I feel stressed', 'I feel anxious', 'I feel sad', 'I feel great'],
    stress: ['Try breathing exercise', 'Tell me more', 'I also feel anxious'],
    anxiety: ['Try grounding exercise', 'Tell me more', 'I feel overwhelmed'],
    sadness: ['Try journaling', 'I feel lonely', 'I need resources'],
    loneliness: ['Go to Peer Support', 'Tell me more', 'I also feel sad'],
    anger: ['Try breathing exercise', 'Tell me more', 'I feel stressed'],
    sleep: ['Try meditation', 'Tell me more', 'I need resources'],
    academic: ['I feel stressed', 'I feel anxious', 'I need motivation'],
    motivation: ['Try journaling', 'Tell me more', 'I feel stressed'],
    crisis: ['Show me resources', 'I need help'],
    positive: ['Thank you!', 'I want to log my mood'],
    thanks: ['Log my mood', 'Try stress relief', 'Bye!'],
    default: ['I feel stressed', 'I feel anxious', 'I feel sad', 'Try stress relief']
}

function detectIntent(message) {
    const lower = message.toLowerCase().trim()

    if (keywords.crisis.some(k => lower.includes(k))) return 'crisis'

    for (const [intent, words] of Object.entries(keywords)) {
        if (intent === 'crisis') continue
        if (words.some(k => lower.includes(k))) return intent
    }

    return 'default'
}

function getResponse(message) {
    const intent = detectIntent(message)
    const pool = responses[intent]
    const reply = pool[Math.floor(Math.random() * pool.length)]
    const suggestions = quickReplies[intent] || quickReplies.default

    return { text: reply, suggestions, intent }
}

export { getResponse }
