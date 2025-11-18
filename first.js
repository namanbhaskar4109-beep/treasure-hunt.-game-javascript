console.log("Welcome to Treasure Hunt!");
let playerName = "Adventurer", coins = 0, health = 5, score = 0;
let hasKey = false, room = 1, maxRooms = 6, trapped = false;
let rounds = 0, gameOver = false, secretFound = false, flagBonus = false;
console.log("Player:", playerName, "Health:", health, "Coins:", coins);

for (room = 1; room <= maxRooms; room++) {
  rounds += 1;
  console.log("----- Room", room, "-----");
  switch (room) {
    case 1:
      console.log("Old Hall: chest found."); coins += 10; score += 5; break;
    case 2:
      console.log("Spike Trap:"); if (!trapped) { health -= 2; trapped = true; console.log("Spikes! -2 health."); } else { console.log("You dodge the spikes."); } break;
    case 3:
      console.log("Merchant: key costs 10 coins."); if (coins >= 10 && !hasKey) { coins -= 10; hasKey = true; score += 10; console.log("Bought a key."); } else if (!hasKey) { console.log("Cannot afford the key."); } else { console.log("Nothing to buy."); } break;
    case 4:
      console.log("Puzzle Chamber:"); let guess = (rounds % 2) + 1; let secret = 1; if (guess === secret) { coins += 15; score += 15; console.log("Puzzle solved!"); } else { health -= 1; console.log("Puzzle fails. -1 health."); } break;
    case 5:
      console.log("Locked Door:"); if (hasKey) { console.log("Key used."); score += 20; secretFound = true; } else { console.log("Door locked; detour."); health -= 1; } break;
    case 6:
      console.log("Final Chamber:"); if (hasKey && health > 0) { coins += 40; score += 40; flagBonus = true; console.log("Grand chest opened!"); } else if (score >= 50) { coins += 25; score += 25; console.log("Skill reveals treasure."); } else { health -= 5; console.log("Trap crushes you. -5 health."); } break;
    default:
      console.log("Empty corridor."); break;
  }
  console.log("After room", room, "Health:", health, "Coins:", coins, "Score:", score);
  if (health <= 0) { console.log("You collapsed from injuries."); gameOver = true; }
  if (secretFound && score >= 60) { console.log("Secret exit found. Victory!"); break; }
  if (gameOver) { console.log("Game over."); break; }
} 
if (!gameOver && health > 0) { score += Math.floor(coins / 5); console.log("Final scoring bonus applied."); }

let status = "LOSE";
if (!gameOver && health > 0 && (coins >= 50 || score >= 100 || secretFound || flagBonus)) { status = "WIN"; } else if (gameOver || health <= 0) { status = "LOSE"; }

console.log(""); console.log("Treasure Hunt — Game Summary");
console.log("Player Name:", playerName);
console.log("Final Coins:", coins);
console.log("Final Health:", health);
console.log("Final Score:", score);
console.log("Has Key:", hasKey);
console.log("Status:", status);
console.log("Rooms explored:", rounds, "of", maxRooms);
console.log("Secret Found:", secretFound);
console.log("Flag Bonus:", flagBonus);

console.log("Good luck, adventurer!");