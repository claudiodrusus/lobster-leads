#!/usr/bin/env node

const niche = process.argv[2];

if (!niche) {
  console.log(`
🦞 Lobster Leads - Claw Your Way to Sales Success! 🦞

Usage: lobster-leads <niche>

Example: lobster-leads "AI startups"

Snap snap! 🦞
`);
  process.exit(1);
}

// Company name prefixes and suffixes for generation
const prefixes = [
  'Nova', 'Quantum', 'Apex', 'Stellar', 'Nexus',
  'Vertex', 'Pulse', 'Spark', 'Flux', 'Zenith',
  'Vortex', 'Echo', 'Prime', 'Atlas', 'Cosmos'
];

const suffixes = [
  'Labs', 'Tech', 'AI', 'Systems', 'Solutions',
  'Dynamics', 'Innovations', 'Ventures', 'Digital', 'Co',
  'Hub', 'Works', 'Logic', 'Forge', 'Studio'
];

// Opener templates
const openerTemplates = [
  `Saw your work in the {niche} space - impressive stuff! Would love to chat about how we could help you scale even faster.`,
  `As a fellow {niche} enthusiast, I noticed your company is doing something different. Got 15 minutes for a quick call?`,
  `Your recent growth in {niche} caught my eye. We've helped similar companies 3x their pipeline - interested?`,
  `Love what you're building in {niche}! Quick question: what's your biggest challenge right now?`,
  `Noticed you're making waves in {niche}. We specialize in helping companies like yours - worth a conversation?`,
  `Your approach to {niche} is refreshing. Would you be open to exploring a potential partnership?`,
  `Been following your {niche} journey - you're onto something big. Let's connect!`,
  `Hey! Your {niche} work popped up on my radar. Mind if I share something that might help?`
];

// Channel suggestions
const channels = [
  { name: 'LinkedIn', emoji: '💼', reason: 'Professional network, great for B2B outreach' },
  { name: 'Email', emoji: '📧', reason: 'Direct and personal, high conversion potential' },
  { name: 'Twitter/X', emoji: '🐦', reason: 'Casual engagement, build rapport first' },
  { name: 'Cold Call', emoji: '📞', reason: 'Bold move, but shows confidence' },
  { name: 'Community Slack', emoji: '💬', reason: 'Warm introduction through shared interests' },
  { name: 'Conference', emoji: '🎤', reason: 'Face-to-face networking opportunity' },
  { name: 'Webinar', emoji: '🖥️', reason: 'Educational approach, establish expertise' },
  { name: 'Referral', emoji: '🤝', reason: 'Warm intro through mutual connections' }
];

// Simple seeded random for variety
function seededRandom(seed) {
  let value = seed;
  return function() {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

// Generate a company name
function generateCompanyName(random) {
  const prefix = prefixes[Math.floor(random() * prefixes.length)];
  const suffix = suffixes[Math.floor(random() * suffixes.length)];
  return `${prefix} ${suffix}`;
}

// Generate opener for the niche
function generateOpener(niche, random) {
  const template = openerTemplates[Math.floor(random() * openerTemplates.length)];
  return template.replace(/{niche}/g, niche);
}

// Get suggested channels
function getSuggestedChannels(random) {
  const shuffled = [...channels].sort(() => random() - 0.5);
  return shuffled.slice(0, 2);
}

// Generate leads
function generateLeads(niche, count = 5) {
  const seed = niche.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const random = seededRandom(seed + Date.now());

  const leads = [];
  const usedNames = new Set();

  for (let i = 0; i < count; i++) {
    let companyName;
    do {
      companyName = generateCompanyName(random);
    } while (usedNames.has(companyName));
    usedNames.add(companyName);

    const suggestedChannels = getSuggestedChannels(random);

    leads.push({
      company: companyName,
      opener: generateOpener(niche, random),
      channels: suggestedChannels
    });
  }

  return leads;
}

// Display leads
function displayLeads(niche, leads) {
  console.log(`
🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞

   LOBSTER LEADS - Fresh Catch of the Day!

   Niche: "${niche}"

🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞🦞
`);

  leads.forEach((lead, index) => {
    console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🦞 Lead #${index + 1}: ${lead.company}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 Personalized Opener:
"${lead.opener}"

📣 Suggested Channels:`);

    lead.channels.forEach(channel => {
      console.log(`   ${channel.emoji} ${channel.name} - ${channel.reason}`);
    });
  });

  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🦞 Snap snap! Go get 'em, champ! 🦞

Pro tip: Personalize these further with specific
details about each company for maximum impact!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`);
}

// Main execution
const leads = generateLeads(niche);
displayLeads(niche, leads);
