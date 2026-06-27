const DENTAL_KEYWORDS = [
  "tooth", "teeth", "dental", "dentist", "mouth", "gum", "smile",
  "braces", "whitening", "cleaning", "checkup", "check-up",
  "root canal", "implant", "cavity", "filling", "oral",
  "hygiene", "extract", "surgery", "orthodont", "pediatric",
  "emergency", "pain", "symptom", "appointment", "booking",
  "schedule", "cost", "price", "insurance", "payment",
  "hours", "location", "address", "phone", "contact",
  "clinic", "doctor", "x-ray", "scaling", "polish",
  "crown", "bridge", "veneers", "dentures", "sedation",
  "anesthesia", "nerve", "infection", "swelling", "bleeding",
  "sensitive", "bad breath", "halitosis", "plaque", "tartar",
  "fluoride", "sealant", "night guard", "mouthguard",
  "tmj", "jaw", "grind", "clench", "wisdom",
]

const OUT_OF_SCOPE_PATTERNS = [
  /\b(solve|calculate|compute|math|equation|algebra|calculus|derivative|integral|addition|subtract|multiply|divide|formula)\b/i,
  /\b(code|programming|javascript|python|react|next\.?js|typescript|function|debug|algorithm|software|app\s*develop|website|api)\b/i,
  /\b(recipe|cook|bake|ingredient|kitchen|food\s*blog)\b/i,
  /\b(weather|forecast|temperature|rain|storm)\b/i,
  /\b(stock|invest|trading|crypto|bitcoin|share\s*market|portfolio)\b/i,
  /\b(legal\s*advice|lawyer|sue|lawsuit|contract)\b/i,
  /\b(write\s*(a|an|me)|essay|poem|story|article|blog\s*post|song|rap)\b/i,
  /\b(joke|riddle|fun\s*fact|trivia|game|play)\b/i,
  /\b(translate|translation|what\s*does\s*\w+\s*mean\s*in)\b/i,
]

const SOCIAL_PATTERNS = [
  /^(hi|hello|hey|howdy)\s*(there)?\s*$/i,
  /^(good\s*(morning|afternoon|evening)|howdy)\s*$/i,
  /how\s+are\s+you/i,
  /what'?s?\s+up/i,
  /how('?s)?\s+(it\s+going|your\s+day|everything)/i,
  /nice\s+to\s+(meet|talk\s*to)\s+you/i,
  /(thanks|thank\s+you|ty)\s*$/i,
]

function isDentalRelated(input: string): boolean {
  const lower = input.toLowerCase()
  return DENTAL_KEYWORDS.some((kw) => lower.includes(kw))
}

function matchesPattern(input: string, patterns: RegExp[]): boolean {
  return patterns.some((p) => p.test(input))
}

export function isSocialGreeting(input: string): boolean {
  return matchesPattern(input.trim(), SOCIAL_PATTERNS) && !isDentalRelated(input)
}

export function isOutOfScope(input: string): boolean {
  const trimmed = input.trim()
  if (!trimmed || trimmed.length < 3) return false
  if (isDentalRelated(trimmed)) return false
  return matchesPattern(trimmed, OUT_OF_SCOPE_PATTERNS)
}

export function getOutOfScopeResponse(): string {
  return "I'm sorry, I can only assist with dental-related questions. Is there something about your dental health or our clinic services I can help you with?"
}

export function getGuardrailBlockResponse(): string {
  return "I'm sorry, I can only assist with dental-related questions. Is there something about your dental health or our clinic services I can help you with?"
}
