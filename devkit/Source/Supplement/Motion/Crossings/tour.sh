#!/bin/bash
set -eo pipefail
out=Into-the-Void-Tour.mp4
ffmpeg -v error -y -i before.mp4 -i Grand-Void-Fixed.mp4 -i episode.mp4 -i closing.mp4 -filter_complex "[0:v]setpts=PTS-STARTPTS,fps=24,setsar=1[a];[1:v]setpts=PTS-STARTPTS,fps=24,scale=1280:720:flags=lanczos,setsar=1,format=yuv420p[b];[2:v]setpts=PTS-STARTPTS,fps=24,setsar=1[c];[3:v]setpts=PTS-STARTPTS,fps=24,setsar=1[d];[a][b][c][d]concat=n=4:v=1:a=0[v]" -map '[v]' -c:v libx264 -preset fast -crf 16.5 -pix_fmt yuv420p -colorspace bt709 -color_trc bt709 -color_primaries bt709 -metadata title="Into the Void | A crossing from Lif Khuf" -an -threads 4 -movflags +faststart "$out"
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration:format=size "$out"
