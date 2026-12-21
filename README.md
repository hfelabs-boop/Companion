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

Press **Build your own companion** to change looks (body, face, colours), movement and personality traits. The **Personality** tab shows the rules behind each reaction (when it smiles, blushes, looks away, gets bored) with live numbers, a mood meter and a log of what it just did and why.

The companion you build is remembered in this browser.

### Styles

Five body styles change the whole shape: **Classic** (round), **Tactical** (faceted armour, helmet, comms pod), **Sentinel** (cylinder guard on a base, single lens eye), **Sleek** (glossy capsule with a halo) and **Hover** (floats on a glowing ring). Surfaces can be plain, camo, panelled or hex; faces can add a HUD or scanlines. Ready-made: Ranger (tactical), Warden (serious guard), Aria (polished) and Kite (hover scout), next to the six friendly ones.

### Reads your face

With the camera on, Ollo reads the face it is focused on: smile, open mouth, raised eyebrows, frown, blinks, head tilt and whether you are looking at it. Two personality sliders set how it responds: **Copies your expressions** (it smiles back, widens its eyes, tilts its head, blinks back) and **Catches your mood** (your smile raises its happiness, a frown lowers it). When you look away, it looks where you look.


### Talk live

**Talk live with Ollo** starts a hands-free conversation: Ollo listens, a short pause ends your turn, Claude answers, and Ollo says it aloud while its face and body follow (feelings, nods, waves). It greets you, can speak up after a silence, and can keep short notes between visits (Talk tab, with a Forget button).

To give Ollo its brain on this site, add these in Vercel under **Settings > Environment Variables**, then redeploy:

| Name | Value |
|---|---|
| `ANTHROPIC_API_KEY` | A key from the Claude Console. It stays on the server (`api/brain.mjs`). |
| `OLLO_PASSCODE` | A long passphrase you choose. Visitors type it once per tab. Required, so strangers cannot spend your credit. |
| `OLLO_MODEL` | Optional. Default `claude-haiku-5-5`, the fastest; `claude-sonnet-5-6` is smarter and costs more. |

Set a monthly spend limit in the Console as well. Never put the key in this public repo. Listening needs Chrome, Edge or Safari; in other browsers you can type.

**What is sent:** video stays in the browser. Your words, recent conversation, Ollo's notes, and a word about your expression (such as "smiling") go to Claude. The browser's speech recognition may use its maker's online service. Nothing measured by OpSense is sent to Claude.

### Watch with OpSense

[OpSense](https://github.com/hfelabs-boop/Opsense) measures an operator at their workstation and streams what it measures. With **Watch with OpSense**, Ollo uses that stream instead of opening a camera of its own (OpSense already holds the webcam):

- **Looks at the person** where OpSense sees their face, and mirrors their smile, open mouth, raised eyebrows, frown, blinks and head tilt.
- **Reacts to what OpSense notices**: drowsy eyelids (looks worried and waves), a long eye closure (jumps), a yawn (yawns back), a head nod (startles), high strain from the mouse, keyboard, voice or face indices (slows down and goes quiet for a while), staring at one spot (glances around), someone else coming into view, a new operator signing in (waves hello). Its ears perk up while the person speaks.
- Every reaction is written in the log of the **Personality** tab, with the reason.

How to connect:

1. On the OpSense computer, before `start.bat`, set a stream key in the Command Prompt: `set OPSENSE_STREAM_KEY=` followed by a passphrase of your choice. OpSense accepts web pages from other sites, such as this one on Vercel, only with this key.
2. Start OpSense, open Ollo in Chrome or Edge on the **same computer**, press **Watch with OpSense**, leave the address empty (`127.0.0.1:8777`) or type OpSense's address and port, enter the key and press **Connect to OpSense**. Chrome may ask whether this site may reach devices on your local network: allow it.
3. Without a key: serve this page from the same computer (for example `python -m http.server 8080` in this folder, then open `http://127.0.0.1:8080`). OpSense accepts pages served from this computer.

The address is remembered in this browser; the key is kept only until the tab closes. Ollo only reads: it subscribes to OpSense's `signals`, `events` and `status` topics over `ws://…/api/stream` and sends nothing back but a keep-alive ping. Safari may block an `https` page from reaching `ws://127.0.0.1`; use Chrome or Edge.

### Run it

Open the site in Chrome or Safari and press **Wake Ollo with the camera**, then allow the camera. Without a camera, **Practice with touch instead** lets a finger stand in for a person.

The camera only works on a secure web address (https), such as the Vercel deployment of this repo.
