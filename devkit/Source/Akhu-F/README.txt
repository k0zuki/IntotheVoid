INTO THE VOID    /    AKHU FIELD KIT
Lif Khuf · 18 characters in three expeditions

Open Akhu-Expeditions.html locally in a modern browser. The upper expedition stays fixed so you can compare equipment across recruits. Tap an Akhu in the lower row to keep that individual, then choose New expedition. Select them again to release them. The arrows move through previous rolls. Reset returns to the first two lineups. Browser storage retains recent rolls when available.

At phone widths, switch between the two groups of three with 1 – 3 and 4 – 6 or swipe horizontally. Export sprites writes both visible expeditions to a ZIP.

ARTWORK

Each of the three expedition folders corresponds to one group in the film. The folders are ordered Reader, Scout, Mason, Medic, Envoy and Warden. The Envoy and paired chimes are a proposed sixth specialty for nonverbal contact.

Each lineup.png contains six 64 × 64 transparent idle cells. Each individual sprites.png is a transparent 512 × 128 sheet. Read eight frames per row from left to right. Idle is the top row at 4 fps. Walk is the lower row at 10 fps. Feet meet the ground at local Y = 60. Each starts facing right. Mirror horizontally for left.

GODOT 4

Copy a character folder into your project with Akhu.tres beside sprites.png. After import, assign Akhu.tres to the Sprite Frames property of AnimatedSprite2D. Set the texture filter to Nearest and start idle or walk. At native scale, allow about 42 pixels per second of walking speed. Set speed_scale to suit the movement. An individual sheet contains one facing and two loops. Tools are carried rather than operated during these loops.

APPEARANCE

parties.json has the rendered groups with numeric selections and human-readable traits. The mask catalogue has A through L from the archive and M for the split petals in the sixth full-body design. Each outfit frames the same dark void gap. A tool follows the work its wearer does.

In source/party.js, Parties.examples holds the two starting groups. Parties.roll(previous, locked, seed) returns six specialists. Pass locked as a Set of zero-based column numbers. A kept recruit retains all attributes. New recruits change all five appearance choices from the prior holder of their tool. A group never uses the same mask twice. The bonus third expedition in this kit uses no locks and seed 2745 with the second group as its input.

To rebuild the standalone preview with Node.js, run the following command from this folder.

node source/build.cjs Akhu-Expeditions.html

The source is self-contained and requires no package installation. The existing colony game and the original full-size portrait generator are separate.
