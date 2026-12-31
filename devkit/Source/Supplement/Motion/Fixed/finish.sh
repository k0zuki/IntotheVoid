set -eo pipefail
printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\nfile 'part4.mp4'\n" >seq.txt
ffmpeg -y -v error -f concat -safe 0 -i seq.txt -c copy -movflags +faststart -metadata title="Into the Void — The Grand Void • Fixed pylons" Grand-Void-Fixed.mp4
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration,r_frame_rate Grand-Void-Fixed.mp4
