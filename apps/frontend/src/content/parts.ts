import { Hand, Music, ShieldCheck, SlidersHorizontal, TrendingUp } from "lucide-react";
import type { Part } from "./types";

/** The planned features from the main README. Add a part here and it appears everywhere. */
export const parts: Part[] = [
  {
    id: "moderation",
    name: "Moderation",
    color: "var(--color-tomato)",
    icon: ShieldCheck,
    summary: "Keep the peace, and keep a record of who did what.",
    items: [
      { name: "Bans and kicks", description: "Remove people from the server." },
      { name: "Timeouts", description: "Mute someone for a set time." },
      { name: "Warnings", description: "Note a problem without removing anyone." },
      { name: "Spam filter", description: "Catch message floods as they happen." },
      { name: "Link filter", description: "Decide which links can be posted." },
      { name: "Audit log", description: "See every moderation action afterwards." },
    ],
    demo: [
      { author: "pixelfern", text: "FREE GIFT CARDS click here click here click here" },
      {
        author: "OpenBot",
        bot: true,
        text: "Removed a message from pixelfern.",
        card: { title: "Warning 1", body: "Reason: link filter. Saved to the audit log." },
      },
    ],
  },
  {
    id: "community",
    name: "Community",
    color: "var(--color-marigold)",
    icon: Hand,
    summary: "Greet people, sort them into roles and answer when they need help.",
    items: [
      { name: "Welcome messages", description: "Say hello when someone joins." },
      { name: "Reaction roles", description: "Let members pick their own roles." },
      { name: "Tickets", description: "Open a private channel for a request." },
      { name: "Giveaways", description: "Collect entries and draw a winner." },
      { name: "Polls", description: "Put a question to the whole server." },
    ],
    demo: [
      {
        author: "OpenBot",
        bot: true,
        text: "Welcome in, juniper! Pick a role to see the channels you care about.",
        card: { title: "Pick your roles", body: "Artist, Builder, Just here to read" },
      },
    ],
  },
  {
    id: "leveling",
    name: "Leveling",
    color: "var(--color-mint)",
    icon: TrendingUp,
    summary: "Reward the people who keep the conversation going.",
    items: [
      { name: "XP", description: "Earn points by taking part." },
      { name: "Ranks", description: "Turn points into levels." },
      { name: "Leaderboards", description: "See who has been most active." },
      { name: "Virtual currency", description: "Give your server its own coins." },
    ],
    demo: [
      { author: "tomasz", text: "/rank" },
      {
        author: "OpenBot",
        bot: true,
        text: "Here's where you stand, tomasz.",
        card: { title: "Level 7", body: "640 of 1,000 XP to level 8", progress: 64 },
      },
    ],
  },
  {
    id: "music",
    name: "Music and fun",
    color: "var(--color-rose)",
    icon: Music,
    summary: "Something to do while everyone waits for the last person to show up.",
    items: [
      { name: "Voice playback", description: "Play audio in a voice channel." },
      { name: "Mini-games", description: "Quick games right in the chat." },
      { name: "Fun commands", description: "Small, silly and easy to add to." },
    ],
    demo: [
      { author: "odalys", text: "/roll 2d6" },
      { author: "OpenBot", bot: true, text: "odalys rolled a 5 and a 6. That's 11." },
    ],
  },
  {
    id: "dashboard",
    name: "Dashboard",
    color: "var(--color-sky)",
    icon: SlidersHorizontal,
    summary: "Change settings in your browser, not in a config file.",
    items: [
      { name: "Discord login", description: "Sign in with the account you already have." },
      { name: "Server picker", description: "Choose which server to set up." },
      { name: "Feature settings", description: "Configure each part with a form." },
    ],
    demo: [
      {
        author: "OpenBot",
        bot: true,
        text: "Settings updated from the dashboard.",
        card: { title: "Welcome channel", body: "Changed from #general to #arrivals" },
      },
    ],
  },
];
