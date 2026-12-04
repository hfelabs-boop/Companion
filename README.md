# Companion

Companion bots and avatars that notice people and pay attention to them.

## Ollo (first bot)

A small 3D bot that uses the camera to look for people. When it finds a face it locks onto that person and follows them with its eyes, head and body.

- **Searching:** sweeps its head and looks around; gets bored if no one shows up.
- **Noticing:** eyes widen, ears perk up, waves at someone new.
- **Focused:** follows one person; an attention meter fills the longer it stays with them.
- **Several people:** stays with one, glances at the others, switches only if someone is clearly closer for a while.
- **Lost:** looks toward where the person left, then goes back to searching.

Video is processed in the browser. Nothing is recorded or sent anywhere.

### Run it

Open the site in Chrome or Safari and press **Wake Ollo with the camera**, then allow the camera. Without a camera, **Practice with touch instead** lets a finger stand in for a person.

The camera only works on a secure web address (https), such as the Vercel deployment of this repo.
