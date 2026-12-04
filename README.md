# Companion

Companion bots and avatars that notice people and pay attention to them.

## Ollo (first bot)

A small 3D bot that uses the camera to look for people. When it finds a face it locks onto that person and follows them with its eyes, head and body.

- **Searching:** sweeps its head and looks around; gets bored if no one shows up.
- **Noticing:** eyes widen, ears perk up, waves at someone new.
- **Focused:** follows one person; an attention meter fills the longer it stays with them.
- **Several people:** stays with one, glances at the others, switches only if someone is clearly closer for a while.
- **Lost:** looks toward where the person left, then goes back to searching.

### Build your own

Press **Build your own companion** to change looks (body, face, colours), movement, personality traits and how it talks. The **Personality** tab shows the rules behind each reaction (when it smiles, blushes, looks away, gets bored) with live numbers, a mood meter and a log of what it just did and why.

Each companion has a short share code; opening the page with `#code` at the end of the address loads that companion.

### Styles

Five body styles change the whole shape: **Classic** (round), **Tactical** (faceted armour, helmet, comms pod), **Sentinel** (cylinder guard on a base, single lens eye), **Sleek** (glossy capsule with a halo) and **Hover** (floats on a glowing ring). Surfaces can be plain, camo, panelled or hex; faces can add a HUD or scanlines. Ready-made: Ranger (tactical), Warden (serious guard), Aria (polished) and Kite (hover scout), next to the six friendly ones.

### Reads your face

With the camera on, Ollo reads the face it is focused on: smile, open mouth, raised eyebrows, frown, blinks, head tilt and whether you are looking at it. Two personality sliders set how it responds: **Copies your expressions** (it smiles back, widens its eyes, tilts its head, blinks back) and **Catches your mood** (your smile raises its happiness, a frown lowers it). When you look away, it looks where you look.

### Talk to it

The **Talk** tab sends messages to Claude, which answers in the companion's personality with a mood that shows on its face. Speaking, spoken answers and chat only work when the page is open inside Claude; on other sites everything else still works.

Video is processed in the browser. Nothing is recorded or sent anywhere.

### Run it

Open the site in Chrome or Safari and press **Wake Ollo with the camera**, then allow the camera. Without a camera, **Practice with touch instead** lets a finger stand in for a person.

The camera only works on a secure web address (https), such as the Vercel deployment of this repo.
