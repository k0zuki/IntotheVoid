Into the Void • The Akhu

character.png is the full transparent figure. idle.png is the first idle frame.
sprites.png has two rows of eight 64 × 64 frames, ordered left to right.
Loop the top row at 4 fps for idle and the bottom row at 10 fps for walking.
The figure faces right. Mirror each frame to face left.
Keep the pixels sharp with nearest filtering and integer magnification.
akhu.json records the character choices and animation settings.

Godot 4
Place sprites.png and Akhu.tres together in a new folder inside your project.
After import, assign Akhu.tres to the Sprite Frames property of an AnimatedSprite2D.
Set the texture filter to Nearest. Play idle or walk.
