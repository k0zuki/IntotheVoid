#!/bin/bash
set -eo pipefail
marks=(0 144 288 456 600 744)
for i in "$@"
do
 (
   FPS=48 WIDTH=1920 node render.cjs render ${marks[$i]} ${marks[$i+1]} 2>frames$i.log | ffmpeg -y -loglevel error -nostdin -f rawvideo -pix_fmt rgba -s 1920x1080 -framerate 48 -i pipe:0 -an -filter_threads 1 -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -threads 2 -preset fast -crf 15 part$i.mp4 && echo OK$i
 ) &
 pids[$i]=$!
done
for pid in ${pids[@]}; do wait "$pid"; done
