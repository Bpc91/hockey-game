// PUCKOLO deck — edit freely.

// Shown at the bottom of the main screen. Change it with EVERY push: number up by 1, today's date.
const VERSION = "v3 · Dec 18, 2026";

// Tokens the app fills in:
//   {p}   a player (the app rotates fairly so nobody gets picked on)
//   {p2}  a different player
//   {s1} {s2} {s3}  sip amounts — scaled by the Easy / Normal / Heavy setting
//   {finish}        "finish your drink" (Easy mode softens it to 3 sips)
//   {rival}         a random rival (Flyers, Capitals, Rangers, Islanders, Bruins), same one for the whole card
//   {n1} {n2} {n3}  three random, different names from the card's own `names` list
//
// Card types:
//   luck    — "Puck luck": a game situation for {p}. Tap reveals ONE random outcome from `outcomes`
//             (mostly bad, some good). Write each outcome to finish the setup's sentence ("...").
//             Want one to be rare? Repeat the other lines: each line has an equal chance.
//   dare    — "In the crease": a low-key question or call for {p}. Avoid performances, dances or texting
//             (the Lange goal call is the one exception Brett wants kept).
//   trivia  — question; tap once to reveal the answer (put it in `a`)
//   group   — everyone plays
//   versus  — two players go head to head; for guessing cards put the answer in `a` (nobody should have to leave the app)
//   vote    — everyone points at someone (all tagged min: 3 — pointless with 2 players)
//   rule    — a temporary rule; `end` is shown after `len` [min, max] cards
//   live    — game-event rule (Intermission mode only); lasts until the next intermission
//
// Optional: min: 3  → only used when at least 3 players are in the game.
// Cards tagged `now: true` reference the current season — refresh them each fall.

const DECK = [
  // ───────────────────────── TRIVIA: HISTORY ─────────────────────────
  { type: "trivia", text: "{p}, name all five Penguins Stanley Cup years. Drink {s1} for every one you miss.", a: "1991, 1992, 2009, 2016, 2017" },
  { type: "trivia", text: "{p}, name the team the Pens beat in each Cup Final. Drink {s1} per miss.", a: "1991 North Stars · 1992 Blackhawks · 2009 Red Wings · 2016 Sharks · 2017 Predators" },
  { type: "trivia", text: "{p}, who scored both Penguins goals in Game 7 of the 2009 Final? Wrong = {s2}.", a: "Max Talbot" },
  { type: "trivia", text: "{p}, who scored the Cup-winning goal in Game 6 against San Jose in 2016? Wrong = {s2}.", a: "Kris Letang" },
  { type: "trivia", text: "{p}, who scored the Cup winner in Nashville in 2017 — banked off Pekka Rinne? Wrong = {s2}.", a: "Patric Hornqvist" },
  { type: "trivia", text: "{p}, name all three players on the 2016 HBK line. Drink {s1} per miss.", a: "Carl Hagelin, Nick Bonino, Phil Kessel" },
  { type: "trivia", text: "{p}, which HBK line member is now behind the Pens bench as an assistant coach? Wrong = {s2}.", a: "Nick Bonino" },
  { type: "trivia", text: "{p}, whose shot did Fleury stone in the final seconds of Game 7 of the 2009 Final? Wrong = {s2}.", a: "Nicklas Lidstrom" },
  { type: "trivia", text: "{p}, who won the Conn Smythe in 2009? Wrong = {s2}.", a: "Evgeni Malkin" },
  { type: "trivia", text: "{p}, who won the Conn Smythe in 2016 AND 2017? Wrong = {finish}.", a: "Sidney Crosby — back-to-back" },
  { type: "trivia", text: "{p}, why does Mario wear 66? Wrong = {s2}.", a: "It's Gretzky's 99 flipped upside down" },
  { type: "trivia", text: "{p}, Jagr wore 68 to honor an event from that year. What was it? Wrong = {s2}.", a: "The 1968 Prague Spring / Soviet invasion of Czechoslovakia" },
  { type: "trivia", text: "{p}, why does Sid wear 87? Wrong = {s1}.", a: "Born 8/7/87 — August 7, 1987" },
  { type: "trivia", text: "{p}, what were the five ways Mario scored five goals on New Year's Eve 1988? Drink {s1} per miss.", a: "Even strength, power play, shorthanded, penalty shot, empty net" },
  { type: "trivia", text: "{p}, what did everyone call Mellon Arena? Wrong = {finish}. (Come on.)", a: "The Igloo" },
  { type: "trivia", text: "{p}, what was PPG Paints Arena called when it opened? Wrong = {s2}.", a: "Consol Energy Center" },
  { type: "trivia", text: "{p}, what year did the Penguins play their first NHL season? Within 2 years is safe. Otherwise {s2}.", a: "1967–68 (1967 expansion)" },
  { type: "trivia", text: "{p}, which coach led the 1991 Cup team and always said 'It's a great day for hockey'? Wrong = {s2}.", a: "'Badger' Bob Johnson" },
  { type: "trivia", text: "{p}, which Hall of Fame coach was behind the bench for the 1992 Cup? Wrong = {s2}.", a: "Scotty Bowman" },
  { type: "trivia", text: "{p}, finish the Mike Lange call: 'Elvis has just...' Wrong = {s2}.", a: "'...left the building!'" },
  { type: "trivia", text: "{p}, name any two other Mike Lange catchphrases. Drink {s1} per miss.", a: "e.g. 'Scratch my back with a hacksaw', 'Buy Sam a drink and get his dog a bone', 'He beat him like a rented mule', 'Michael, Michael, Motorcycle'" },
  { type: "trivia", text: "{p}, what year did Mario come out of retirement? Wrong = {s2}.", a: "2000 (December 27, 2000)" },
  { type: "trivia", text: "{p}, what year did Mario become the team's owner? Within 1 year is safe. Otherwise {s2}.", a: "1999" },
  { type: "trivia", text: "{p}, the Pens hold the NHL record for longest win streak. How many games? Wrong = {s2}.", a: "17 straight (1992–93)" },
  { type: "trivia", text: "{p}, which goalie won back-to-back Cups while still technically a rookie? Wrong = {s2}.", a: "Matt Murray (2016 & 2017)" },
  { type: "trivia", text: "{p}, who scored the 'Golden Goal' at the 2010 Olympics, and against which goalie? Drink {s1} per miss.", a: "Sidney Crosby, past Ryan Miller (USA)" },
  { type: "trivia", text: "{p}, which 1992 Cup-winning Penguin is now the Flyers' head coach? Wrong = {s2}.", a: "Rick Tocchet" },
  { type: "trivia", text: "{p}, name the Pens' mascot. Wrong = {finish}.", a: "Iceburgh" },
  { type: "trivia", text: "{p}, who is the Penguins' all-time leader in coaching wins? Wrong = {s2}.", a: "Mike Sullivan" },
  { type: "trivia", text: "{p}, what number does Kris Letang wear? Wrong = {s1}.", a: "58" },
  { type: "trivia", text: "{p}, what number did Marc-André Fleury wear in Pittsburgh? Wrong = {s1}.", a: "29" },
  { type: "trivia", text: "{p}, the Pens and Red Wings met in back-to-back Finals. Which years? Wrong = {s2}.", a: "2008 (Detroit won) and 2009 (Pens won)" },
  { type: "trivia", text: "{p}, how many Norris Trophies has Erik Karlsson won? Wrong = {s2}.", a: "3" },
  { type: "trivia", text: "{p}, in Feb 2001 one Pen had back-to-back hat tricks, starting with a 9–4 beatdown of the Flyers. Who? Wrong = {s2}.", a: "Alexei Kovalev" },
  { type: "trivia", text: "{p}, Mario scored on his first shot of his first NHL shift. Against which team? Wrong = {s2}.", a: "Boston Bruins — October 11, 1984, after stripping Ray Bourque" },
  { type: "trivia", text: "{p}, name all three Penguins whose numbers are retired. Drink {s1} per miss.", a: "Michel Briere (21), Mario Lemieux (66), Jaromir Jagr (68)" },
  { type: "trivia", text: "{p}, the Pens' first mascot was a real live penguin. What was his name? Wrong = {s1}.", a: "Penguin Pete. He even had his own custom skates." },
  { type: "trivia", text: "{p}, what were the Pens' main colors before black and gold? Wrong = {s1}.", a: "Blue and white — they switched in January 1980" },
  { type: "trivia", text: "{p}, which team complained to the NHL when the Pens switched to black and gold? Wrong = {s2}.", a: "Boston Bruins. They lost that one." },
  { type: "trivia", text: "{p}, which action star fights Iceburgh in a 1995 movie set at the Igloo, and what's the movie? Drink {s1} per miss.", a: "Jean-Claude Van Damme, Sudden Death" },
  { type: "trivia", text: "{p}, what did Phil Kessel eat out of the Stanley Cup in 2017? Wrong = {finish}.", a: "Hot dogs. On a golf course." },
  { type: "trivia", text: "{p}, who ended the four-overtime playoff game in Washington in 1996? Wrong = {s2}.", a: "Petr Nedved" },
  { type: "trivia", text: "{p}, which Flyer ended the five-overtime playoff game in 2000? Wrong = {s2}. Right = {s1} anyway, for having to remember it.", a: "Keith Primeau" },
  { type: "trivia", text: "{p}, down 3–0 in Philly in 2009, which Pen fought Dan Carcillo and then shushed the crowd? Wrong = {s2}.", a: "Max Talbot. The Pens scored the next five and won the series." },
  { type: "trivia", text: "{p}, Rob Scuderi flubbed a quote in the 2009 playoffs and got a nickname out of it. What was it? Wrong = {s2}.", a: "'The Piece'" },
  { type: "trivia", text: "{p}, which backup goalie made 'The Save' against the Devils in the 1991 playoffs? Wrong = {s2}.", a: "Frank Pietrangelo, robbing Peter Stastny" },
  { type: "trivia", text: "{p}, which defenseman beat Dominik Hasek in overtime of Game 7 in 2001? Wrong = {s2}.", a: "Darius Kasparaitis" },
  { type: "trivia", text: "{p}, who scored in double overtime of Game 7 against Ottawa to send the Pens to the 2017 Final? Wrong = {s2}.", a: "Chris Kunitz" },
  { type: "trivia", text: "{p}, which Pen led the whole NHL in goals in the 2017 playoffs? Wrong = {s2}.", a: "Jake Guentzel, with 13 — as a rookie" },
  { type: "trivia", text: "{p}, which team was Sid playing when he scored his 500th goal? Wrong = {s1}.", a: "The Flyers, obviously. February 2022, and the Pens won in OT." },
  { type: "trivia", text: "{p}, Sid won the first Winter Classic in a snowy shootout. Which team did he beat? Wrong = {s2}.", a: "Buffalo Sabres — January 1, 2008" },
  { type: "trivia", text: "{p}, how many career goals did Mario score? Within 25 is safe. Otherwise {s2}.", a: "690" },
  { type: "trivia", text: "{p}, Mario missed two months of 1992–93 getting cancer treatment and still won the scoring title. How many points? Within 15 is safe. Otherwise {s2}.", a: "160, in just 60 games" },
  { type: "trivia", text: "{p}, who held the Pens' career points record before Mario took it in 1989? Wrong = {s1}.", a: "Rick Kehoe" },

  // ───────────────────────── TRIVIA: CURRENT ─────────────────────────
  { type: "trivia", now: true, text: "{p}, who's the Pens' head coach, and which team was he an assistant for before? Drink {s1} per miss.", a: "Dan Muse — New York Rangers" },
  { type: "trivia", now: true, text: "{p}, which ex-Pens coach is now running the Rangers' bench? Wrong = {s2}.", a: "Mike Sullivan" },
  { type: "trivia", now: true, text: "{p}, who knocked the Pens out of the 2026 playoffs — and who scored the OT series winner? Drink {s1} per miss. Everyone drinks {s1} regardless. Too soon.", a: "The Flyers. Cam York, Game 6 OT." },
  { type: "trivia", now: true, text: "{p}, Geno came back for this season. What number season is it for him in Pittsburgh? Wrong = {s2}.", a: "His 21st" },
  { type: "trivia", now: true, text: "{p}, name the two goalies on the Pens' 2026–27 opening night roster. Drink {s1} per miss.", a: "Sergei Murashov and Arturs Silovs" },
  { type: "trivia", now: true, text: "{p}, which goalie did the Pens trade to Edmonton in December 2025? Wrong = {s2}.", a: "Tristan Jarry" },
  { type: "trivia", now: true, text: "{p}, who's the Pens' GM? Wrong = {s2}.", a: "Kyle Dubas" },
  { type: "trivia", now: true, text: "{p}, how many points did the Pens finish with in 2025–26? Within 4 is safe. Otherwise {s2}.", a: "98" },
  { type: "trivia", now: true, text: "{p}, name two players who are currently in the Penguins Hall of Fame. Drink {s1} per miss.", a: "Any two: Apps, Binkley, Burrows, Coffey, Fleury, Francis, Kehoe, Lemieux, Mullen, Murphy, Pronovost, Recchi, Samuelsson, Stevens. (Jagr, Barrasso and Kunitz are voted in, but not inducted yet.)" },

  // ───────────────────────── PUCK LUCK (tap to see what happened) ─────────────────────────
  { type: "luck", text: "{p}, Pens are down 1 to the {rival}. Goalie pulled, 90 seconds left...", outcomes: [
    "...and the {rival} hit the empty net. Drink {s2}.",
    "...they tie it with 8 seconds left! Then lose in the shootout. Drink {s3}.",
    "...they tie it, then win it in overtime. Hand out {s3}.",
    "...a shot rings off the post as the horn goes. Drink {s1}.",
    "...{rival} empty-netter. Then another one. Drink {s3}." ] },
  { type: "luck", text: "{p}, it's overtime against the {rival}...", outcomes: [
    "...and the Pens win it on a 2-on-1. Hand out {s2}.",
    "...and the {rival} score off a skate. Ugliest goal you've ever seen. Drink {s2}.",
    "...Pens score! Offside review. Goal's off, and the {rival} win it a minute later. Drink {s3}." ] },
  { type: "luck", text: "{p}, the {rival} score and the Pens challenge for offside...", outcomes: [
    "...and win. Goal's off. Hand out {s2}.",
    "...and lose. That's a delay-of-game penalty on top of it. Drink {s2}.",
    "...and lose, and the {rival} score again on the power play. Drink {s3}." ] },
  { type: "luck", text: "{p}, the Pens get a 5-minute power play against the {rival}...", outcomes: [
    "...and score twice. Hand out {s2}.",
    "...and give up a shorthanded goal. Drink {s2}.",
    "...and don't even get a shot on net. Drink {s2}." ] },
  { type: "luck", text: "{p}, it's a shootout against the {rival}...", outcomes: [
    "...Pens go 3 for 3. Hand out {s3}.",
    "...it goes 9 rounds and a {rival} defenseman ends it. Drink {s2}.",
    "...Pens shooters go 0 for 3. Drink {s2}." ] },
  { type: "luck", text: "{p}, Pens are up 3–0 on the {rival} after two...", outcomes: [
    "...and blow it. Lose in overtime. Drink {s3}.",
    "...and cruise to a shutout. Hand out {s2}.",
    "...and hang on to win 3–2. You didn't breathe for 20 minutes. Drink {s1}." ] },
  { type: "luck", text: "{p}, it's Game 7 against the {rival}...", outcomes: [
    "...and the Pens win it. Hand out {s3}.",
    "...and lose in double overtime. {finish}.",
    "...and the {rival} goalie stands on his head. Pens lose 1–0. Drink {s3}." ] },
  { type: "luck", text: "{p}, the puck takes a weird bounce off the end boards...", outcomes: [
    "...right onto a Pens stick. Goal. Hand out {s2}.",
    "...right past the Pens goalie. Drink {s2}.",
    "...and over the glass into your lap. Souvenir! Hand out {s3}." ] },
  { type: "luck", text: "{p}, the refs are calling it tight tonight against the {rival}...", outcomes: [
    "...Pens get four power plays. Hand out {s2}.",
    "...every call goes the {rival}' way. Drink {s2}.",
    "...a {rival} player dives and somehow draws a penalty. Drink {s2}." ] },
  { type: "luck", text: "{p}, the Pens' starting goalie gets hurt in warmups...", outcomes: [
    "...and the backup steals a win. Hand out {s3}.",
    "...and the backup lets in five. Drink {s2}.",
    "...and the backup gets pulled halfway through the second. Drink {s3}." ] },
  { type: "luck", text: "{p}, you finally got seats on the glass...", outcomes: [
    "...right behind the {rival} bench. All night. Drink {s1}.",
    "...and you end up on the Jumbotron. Hand out {s2}.",
    "...and a player flips you a puck in warmups. Hand out {s2}.",
    "...and you spill a full beer before puck drop. Drink {s2}." ] },
  { type: "luck", text: "{p}, you go to the concession stand at the end of the first...", outcomes: [
    "...and miss two Pens goals. Drink {s2}.",
    "...and there's no line. Hand out {s1}.",
    "...and pay way too much for a beer. Drink {s1} to get your money's worth." ] },
  { type: "luck", text: "{p}, you leave early to beat traffic. Pens are down 2 with five minutes left...", outcomes: [
    "...and they come back and win. Drink {s3}.",
    "...and they lose. Smart move. Hand out {s1}.",
    "...and they lose, and you still sit in traffic for 40 minutes. Drink {s1}." ] },
  { type: "luck", text: "{p}, a {rival} fan sits next to you and won't stop talking...", outcomes: [
    "...and the Pens win 5–1. Hand out {s2}.",
    "...and the {rival} win. He wants a high-five. Drink {s2}.",
    "...and he spills his beer on you. Drink {s1}." ] },
  { type: "luck", text: "{p}, you buy the jersey of the Pens' hottest player...", outcomes: [
    "...and he's traded the next week. Drink {s2}.",
    "...and he scores a hat trick that night. Hand out {s2}.",
    "...and the name's spelled wrong on the back. Drink {s1}." ] },
  { type: "luck", text: "{p}, the Pens are on a 4-game win streak and you're wearing your lucky shirt...", outcomes: [
    "...then you wash it. Streak's over. Drink {s2}.",
    "...and the streak hits 5. Hand out {s2}." ] },
  { type: "luck", text: "{p}, it's trade deadline day...", outcomes: [
    "...and the Pens land a big name. Hand out {s2}.",
    "...and they trade your favorite player for a 4th-round pick. Drink {s2}.",
    "...and they do nothing. Drink {s1}." ] },
  { type: "luck", text: "{p}, you buy 50/50 raffle tickets at the game...", outcomes: [
    "...and you win. Hand out {s3}.",
    "...and you lose. Again. Drink {s1}.",
    "...and the guy next to you wins. Drink {s1}." ] },
  { type: "luck", text: "{p}, Ovechkin winds up for a one-timer from his spot...", outcomes: [
    "...and scores. Everyone in the building knew it was coming. Drink {s3}.",
    "...and his stick explodes. Hand out {s2}.",
    "...off the goalie's mask and in. Drink {s2}." ] },
  { type: "luck", text: "{p}, Sid and Geno get a 2-on-1 against the {rival}...", outcomes: [
    "...tic-tac-toe, goal. Hand out {s3}.",
    "...pass, pass, pass, nobody shoots. Drink {s2}.",
    "...it gets picked off and the {rival} score the other way. Drink {s3}." ] },
  { type: "luck", text: "{p}, the {rival} pull their goalie. Pens are up 1...", outcomes: [
    "...and the Pens hit the empty net from their own end. Hand out {s2}.",
    "...and ice it four times in a row. They hang on, barely. Drink {s1}.",
    "...and the {rival} tie it with 4 seconds left. Drink {s3}." ] },
  { type: "luck", text: "{p}, the puck's loose in the {rival} crease with 3 seconds left...", outcomes: [
    "...and the Pens jam it home. Hand out {s3}.",
    "...and the goalie falls on it. Drink {s1}.",
    "...and it goes in right after the horn. Drink {s2}." ] },
  { type: "luck", text: "{p}, a Pen drops the gloves with the {rival}' toughest guy...", outcomes: [
    "...and wins it clean. Hand out {s2}.",
    "...and goes down in one punch. Drink {s2}.",
    "...and gets the extra penalty. The {rival} score on it. Drink {s3}." ] },
  { type: "luck", text: "{p}, the Pens call up a kid from Wilkes-Barre...", outcomes: [
    "...and he scores on his first shot. Hand out {s3}.",
    "...and he takes two penalties in his first period. Drink {s2}.",
    "...and he plays three minutes all night. Drink {s1}." ] },
  { type: "luck", text: "{p}, the ref skates to center ice to announce the review...", outcomes: [
    "...good goal, Pens. Hand out {s2}.",
    "...and his mic doesn't work. Drink {s1} while you wait.",
    "...goal, {rival}. You boo anyway. Drink {s2}." ] },
  { type: "luck", text: "{p}, the Zamboni breaks down mid-lap...", outcomes: [
    "...and you beat everyone to the beer line. Hand out {s2}.",
    "...and the ice is garbage. The {rival} score on a bad bounce. Drink {s2}.",
    "...and the second one breaks down too. Drink {s1}." ] },
  { type: "luck", text: "{p}, you sneak down to better seats in the second...", outcomes: [
    "...and nobody ever checks. Hand out {s2}.",
    "...and the usher wants to see your ticket. Drink {s2}.",
    "...and the real owners show up. They're {rival} fans. Drink {s3}." ] },
  { type: "luck", text: "{p}, you hit Bar Bar before the game...", outcomes: [   // repeated lines = more likely
    "...and it's empty. Hand out {s2}.",
    "...and it's empty. Hand out {s2}.",
    "...and it's empty. Hand out {s2}.",
    "...and it's packed. Drink {s2}.",
    "...and it's packed. Drink {s2}.",
    "...and it's packed. Drink {s2}.",
    "...and they don't have heat. Drink {s3} to stay warm." ] },
  { type: "luck", text: "{p}, you go to the Lexus Club after a Pens win...", outcomes: [
    "...and it's open, with free popcorn. Hand out {s2}.",
    "...and it's closed for a private event. Drink {s1}.",
    "...and IC Light is on special. Everyone drinks {s1}." ] },
  { type: "luck", text: "{p}, your phone's at 4% and the tickets are on it...", outcomes: [
    "...and they scan at 1%. Hand out {s2}.",
    "...and it dies at the gate. Drink {s2}.",
    "...and the tickets are for tomorrow. Drink {s3}." ] },
  { type: "luck", text: "{p}, the beer guy stops at your row...", outcomes: [
    "...and you're his last two. Perfect timing. Hand out {s2}.",
    "...and he blocks your view of a Pens goal. Drink {s2}.",
    "...and all he's got left is a warm seltzer. Drink {s1}." ] },
  { type: "luck", text: "{p}, Iceburgh is heading straight for your section...", outcomes: [
    "...and hands you a t-shirt. Hand out {s2}.",
    "...and steals your popcorn. Drink {s1}.",
    "...and drags you into the on-ice contest. You wipe out. Drink {s2}." ] },
  { type: "luck", text: "{p}, you bet a {rival} fan at work a case of beer on tonight's game...", outcomes: [
    "...and the Pens win by four. Hand out {s3}.",
    "...and the Pens lose in overtime. Drink {s2}.",
    "...and the Pens win, but he never pays up. Drink {s1}." ] },
  { type: "luck", text: "{p}, you're watching from the couch and your stream is 30 seconds behind...", outcomes: [
    "...and your phone buzzes: {rival} goal. Drink {s2}.",
    "...and the neighbors start cheering early. Pens goal! Hand out {s2}.",
    "...and it freezes in overtime. Drink {s3}." ] },
  { type: "luck", text: "{p}, you told everybody this was the Pens' year...", outcomes: [
    "...and they win ten straight. Hand out {s3}.",
    "...and they lose seven straight. Drink {s3}.",
    "...and somebody saved the text. Drink {s2}." ] },

  // ───────────────────────── IN THE CREASE (low-key, mostly no performing) ─────────────────────────
  { type: "dare", text: "{p}, give us your best Mike Lange goal call. {p2} rates it. Under a 6? Drink {s2}." },
  { type: "dare", text: "{p}, say one genuinely nice thing about the Flyers. Can't do it? {finish}." },
  { type: "dare", text: "{p}, name 5 current Penguins in 10 seconds. {p2} counts. Drink {s1} for each one you miss." },
  { type: "dare", text: "{p}, rank Mario, Sid, Geno and Jagr. If {p2} disagrees with any spot, you both drink {s1}." },
  { type: "dare", text: "{p}, who's the most underrated Penguin ever? If {p2} doesn't buy it, drink {s1}." },
  { type: "dare", text: "{p}, what's your worst hockey take of all time? Confess it or drink {s2}." },
  { type: "dare", text: "{p}, what's your earliest Pens memory? Tell it or drink {s2}." },
  { type: "dare", text: "{p}, name a Pen from every decade: 70s, 80s, 90s, 00s, 10s, 20s. Drink {s1} per gap." },
  { type: "dare", text: "{p}, swap a sip of your drink with {p2}'s. No complaints allowed." },
  { type: "dare", text: "{p}, if you could have a beer with any Penguin ever, who? {p2} has to approve your answer or you drink {s1}." },
  { type: "dare", text: "{p}, pick your all-time Pens lineup: 3 forwards, 2 D, 1 goalie. Drink {s1} if {p2} would change even one." },
  { type: "dare", text: "{p}, guess {p2}'s favorite Penguin ever. Wrong? Drink {s2}. Right? Hand out {s2}." },
  { type: "dare", text: "{p}, describe a Penguin in three words. No names, numbers or positions. {p2} gets one guess. Right? Hand out {s2}. Wrong? Drink {s2}." },
  { type: "dare", text: "{p}, which Pens loss still bothers you? Name it or drink {s2}. If {p2} is still mad too, you both drink {s1}." },
  { type: "dare", text: "{p}, what's the ugliest jersey the Pens ever wore? If {p2} has owned it, drink {s2}." },
  { type: "dare", text: "{p}, name 3 things that were better at the Igloo. Drink {s1} per miss." },
  { type: "dare", text: "{p}, pick your own goal song. If {p2} wouldn't cheer to it, drink {s1}." },
  { type: "dare", text: "{p}, keep one, trade one, bench one: {n1}, {n2}, {n3}. If {p2} disagrees, you both drink {s1}.",
    names: ["Crosby", "Malkin", "Lemieux", "Jagr", "Francis", "Coffey", "Gonchar", "Fleury", "Matt Murray", "Orpik", "Letang", "Rust", "Guentzel"] },

  // ───────────────────────── EVERYONE ─────────────────────────
  { type: "group", text: "Everyone who owns a Crosby jersey drinks {s1}. Own a Malkin jersey? Hand out {s2}." },
  { type: "group", text: "Everyone who saw a game at the Igloo, raise a glass to the roof and drink {s2}." },
  { type: "group", text: "Toast to Geno's 21st season. Everyone drinks {s2}." , now: true },
  { type: "group", text: "Toast Karlsson while he's still ours. Everyone drinks {s2}.", now: true },
  { type: "group", text: "Last one to touch something black and gold drinks {s2}." },
  { type: "group", text: "Everyone wearing Pens gear right now hands out {s1}. Not wearing any? Drink {s2}, bandwagoner." },
  { type: "group", text: "Category: Penguins goalies, all-time. {p} starts, go back and forth. First to blank or repeat drinks {s2}." },
  { type: "group", text: "Category: Pens with a Cup ring. {p} starts. First to blank drinks {s2}." },
  { type: "group", text: "Category: current Penguins. {p} starts. First to blank drinks {s2}." , now: true },
  { type: "group", text: "Category: Penguins nicknames (Geno, Flower, Tanger...). {p} starts. First to blank drinks {s2}." },
  { type: "group", text: "Category: Flyers you can't stand. {p} starts. First to blank drinks {s2}." },
  { type: "group", text: "Category: Penguins defensemen, any era. {p} starts. First to blank drinks {s2}." },
  { type: "group", text: "Category: Pittsburgh sports legends, any sport. {p} starts. First to blank drinks {s2}." },
  { type: "group", text: "Everyone who's ever caught a puck or a t-shirt at a game hands out {s2}." },
  { type: "group", text: "Waterfall for Mario's comeback. {p} starts drinking, and nobody can stop until the person before them stops." , min: 3 },
  { type: "group", text: "Everyone who has ever cried over the Penguins drinks {s1}. Be honest." },
  { type: "group", text: "Everyone who was alive for the '91 Cup drinks {s1}. Everyone who wasn't, hand out {s1}." },
  { type: "group", text: "Everyone who's ever left a game early and missed a comeback drinks {s2}." },
  { type: "group", text: "Everyone drinks {s1} for Badger Bob. It's a great day for hockey." },
  { type: "group", min: 3, text: "{p}, pick 2 people. On 3, they each say a Penguin, any era. Match? They hand out 5 sips. No match? They both drink {s1}." },
  { type: "group", text: "Social! Cheers to the 1991 Stanley Cup. The first one. Everyone drinks {s1}." },
  { type: "group", text: "Social! Cheers to the 1992 Stanley Cup. Back-to-back. Everyone drinks {s1}." },
  { type: "group", text: "Social! Cheers to the 2009 Stanley Cup. Game 7 in Detroit. Everyone drinks {s1}." },
  { type: "group", text: "Social! Cheers to the 2016 Stanley Cup. Won it in San Jose. Everyone drinks {s1}." },
  { type: "group", text: "Social! Cheers to the 2017 Stanley Cup. Back-to-back, again. Everyone drinks {s1}." },
  { type: "group", text: "Social! Cheers to Mario. No. 66. Everyone drinks {s1}." },
  { type: "group", text: "Social! Cheers to Sid. No. 87. Everyone drinks {s1}." },
  { type: "group", text: "Social! Cheers to Jagr. No. 68, and the mullet. Everyone drinks {s1}." },
  { type: "group", text: "Social! Cheers to Geno. No. 71. Everyone drinks {s1}." },
  { type: "group", text: "Toast to Penguin Pete, the Pens' real live mascot. Everyone drinks {s1}. Now do it again for his replacement, Re-Pete." },
  { type: "group", text: "Category: guys who played for both the Pens and the Flyers. {p} starts. First to blank drinks {s2}." },
  { type: "group", text: "Category: ex-Penguins still playing somewhere else. {p} starts. First to blank drinks {s2}." },
  { type: "group", text: "Category: Penguins head coaches, all-time. {p} starts. First to blank drinks {s2}." },
  { type: "group", text: "Category: NHL mascots. {p} starts. First to blank drinks {s2}." },
  { type: "group", text: "Everyone who's been to a Pens road game hands out {s2}. Never been? Drink {s1}." },

  // ───────────────────────── FACEOFF (head to head) ─────────────────────────
  { type: "versus", text: "Faceoff: {p} vs {p2}. Rock-paper-scissors, best of 3 like a shootout. Loser drinks {s2}." },
  { type: "versus", text: "Faceoff: {p} vs {p2}. Name Pens players A to Z, alternating letters. First to blank drinks {s2}." },
  { type: "versus", text: "Faceoff: {p} vs {p2}. Staring contest — Fleury focus. First to blink drinks {s2}." },
  { type: "versus", text: "Faceoff: {p} vs {p2}. Who can name more players from the 2009 Cup team? Alternate. First to blank drinks {s2}." },
  { type: "versus", text: "Faceoff: {p} vs {p2}. Guess how many career goals Crosby had going into the 2026–27 season. Farther guess drinks {s2}.", a: "654" },
  { type: "versus", text: "Faceoff: {p} vs {p2}. Guess how many regular-season games Geno had played going into 2026–27. Farther guess drinks {s2}.", a: "1,269" },
  { type: "versus", text: "Faceoff: {p} vs {p2}. Guess Mario's career points. Farther guess drinks {s2}.", a: "1,723" },
  { type: "versus", text: "Faceoff: {p} vs {p2}. Name Stanley Cup winning goal scorers for any NHL team. First to blank drinks {s2}." },

  // ───────────────────────── VOTE ─────────────────────────
  { type: "vote", text: "On 3, point at who's most likely to end up on the Jumbotron. Most fingers drinks {s2}. Tie? Everyone drinks.", min: 3 },
  { type: "vote", text: "On 3, point at who'd cry first when Sid retires. Most fingers drinks {s2}.", min: 3 },
  { type: "vote", text: "On 3, point at who's most likely to spill a beer in the upper deck. Most fingers drinks {s2}.", min: 3 },
  { type: "vote", text: "On 3, point at who's most likely to start a 'Let's go Pens' chant in a random bar. Most fingers hands out {s2}.", min: 3 },
  { type: "vote", text: "On 3, point at who'd be the worst ref. Most fingers drinks {s2}.", min: 3 },
  { type: "vote", text: "On 3, point at who's most likely to buy a jersey of a guy who gets traded a week later. Most fingers drinks {s2}.", min: 3 },
  { type: "vote", text: "On 3, point at who'd last longest arguing with a Flyers fan. Most fingers hands out {s2}.", min: 3 },
  { type: "vote", text: "On 3, point at who's the bigger bandwagoner. Most fingers drinks {s2}.", min: 3 },
  { type: "vote", text: "On 3, point at who'd make a better Penguins enforcer. Most fingers hands out {s2}.", min: 3 },
  { type: "vote", text: "On 3, point at who'd get kicked out of the arena first. Most fingers drinks {s2}.", min: 3 },

  // ───────────────────────── RULES (last a few cards) ─────────────────────────
  { type: "rule", len: [5, 9], text: "Flyers swear jar: anyone who says 'Flyers' or 'Philly' drinks {s1}.", end: "The swear jar is closed. Say 'Flyers' freely (but why would you)." },
  { type: "rule", len: [4, 7], text: "{p} is in the penalty box. No talking. Every word costs {s1}.", end: "{p}'s penalty is over — they're back on the ice and can talk again." },
  { type: "rule", len: [6, 10], text: "{p} gives everyone a hockey nickname. Use anyone's real name and drink {s1}.", end: "Nicknames are retired. Real names are back." },
  { type: "rule", len: [5, 8], text: "Canada rule: {p} has to end every sentence with 'eh'. Each miss = {s1}.", end: "{p} has left Canada. No more 'eh'." },
  { type: "rule", len: [5, 9], text: "Shootout hands: everyone drinks with their non-dominant hand. Slip up = {s1}.", end: "Dominant hands are back." },
  { type: "rule", len: [5, 9], text: "{p} wears the C. Whenever {p} drinks, everyone drinks.", end: "{p} hands back the C." },
  { type: "rule", len: [5, 8], text: "Cap space: nobody can say a number. Each slip = {s1}.", end: "Numbers are back. The cap is cleared." },
  { type: "rule", len: [5, 9], text: "Ref's whistle: nobody can say the word 'drink'. Slip = {s1}.", end: "The whistle's done. Say 'drink' all you want." },
  { type: "rule", len: [5, 9], text: "Power play: {p} is on the man advantage — every time {p} drinks, {p2} drinks too.", end: "The power play is over. {p2} is off the hook." },
  { type: "rule", len: [4, 7], text: "Before every sip, you have to say 'Let's go Pens'. Forget it and drink {s1} extra.", end: "The chant requirement is lifted." },
  { type: "rule", len: [5, 9], text: "Coach's challenge: {p} can throw out one card before this rule ends. Just hit the skip arrow.", end: "Challenge expired. Never used it, {p}? Drink {s1}." },
  { type: "rule", len: [5, 8], text: "Yinzer rule: {p} has to say 'yinz' instead of 'you'. Each miss = {s1}.", end: "{p} can go back to saying 'you'." },
  { type: "rule", len: [5, 8], text: "Neutral zone: your drink can't touch the table. Set it down = {s1}.", end: "Drinks can go back on the table." },
  { type: "rule", len: [4, 7], text: "No questions at the podium: nobody can ask a question. Slip = {s1}.", end: "The press conference is over. Ask away." },
  { type: "rule", len: [5, 9], text: "He's 'The Captain': nobody can say 'Sid', 'Crosby' or '87'. Slip = {s1}.", end: "You can call him Sid again." },
  { type: "rule", len: [5, 9], text: "Eyes on the ice: check your phone for anything but this game and drink {s2}.", end: "Phones are fine again." },
  { type: "rule", len: [5, 8], text: "Unsportsmanlike conduct: anyone who swears drinks {s1}.", end: "Swear all you want. It's a hockey game." },
  { type: "rule", len: [4, 7], text: "{p} has to start every answer with 'Upon further review'. Each miss = {s1}.", end: "The review is over. {p} can talk normally." },

  // ───────────────────────── LIVE (Intermission mode — last until next intermission) ─────────────────────────
  { type: "live", text: "Every Pens goal: {p} hands out {s3}." },
  { type: "live", text: "Every Pens penalty: {p} drinks {s1}." },
  { type: "live", text: "Every time Crosby gets a point: everyone drinks {s1}." },
  { type: "live", text: "If Malkin scores: everyone {finish}." },
  { type: "live", text: "Every icing call: {p2} drinks {s1}." },
  { type: "live", text: "Every time the goal song plays: {p} and {p2} cheers and drink {s1}." },
  { type: "live", text: "Other team scores: {p} drinks {s2}. Pens score: {p} hands out {s2}." },
  { type: "live", text: "Puck hits the post or crossbar: everyone drinks {s2}." },
  { type: "live", text: "Every TV timeout: {p} vs {p2}, rock-paper-scissors. Loser drinks {s1}." },
  { type: "live", text: "Fight on the ice: everyone {finish}." },
  { type: "live", text: "Every point by Letang or Karlsson: everyone drinks {s1}." },
  { type: "live", now: true, text: "Every Ben Kindel point: everyone drinks {s1}." },
  { type: "live", text: "{p} picks a Penguin now. Every time the PA announces that player's name, {p2} drinks {s1}." },
  { type: "live", text: "Pens power-play goal: {p} hands out {s3}." },
  { type: "live", text: "Every kiss cam or fan cam: {p} drinks {s1}." },
  { type: "live", text: "Prediction: {p} calls the score at the end of next period. Exactly right? Hand out {s3}. Wrong? Drink {s1}." },
  { type: "live", text: "Pens go a man down on a penalty kill and kill it off: {p} hands out {s2}." },
  { type: "live", text: "Every big hit that gets the crowd going: {p2} drinks {s1}." },
  { type: "live", text: "Goalie gets pulled or a goal gets reviewed: everyone drinks {s2}." },
  { type: "live", text: "Next goal: {p} has the Pens, {p2} has the other guys. Whoever's team gets scored on drinks {s2}." },
  { type: "live", text: "Next penalty: {p} calls which team takes it, right now. Right? Hand out {s2}. Wrong? Drink {s2}." },
  { type: "live", text: "{p} calls it now: over or under 10 Pens shots next period. Right? Hand out {s2}. Wrong? Drink {s2}." },
  { type: "live", text: "Every offside call: {p} drinks {s1}." },
  { type: "live", text: "Every broken stick: {p2} drinks {s1}." },
  { type: "live", text: "Every 'Let's go Pens' chant: last one to join in drinks {s1}." },
  { type: "live", text: "Every time somebody makes your row stand up during play: {p2} drinks {s1}." },
  { type: "live", text: "Pens goalie makes a save that gets the crowd on its feet: {p} hands out {s2}." },
  { type: "live", text: "Pens score shorthanded: {p} hands out {s3}, and {p2} drinks {s1} for good luck." },
];
