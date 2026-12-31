set -eo pipefail
out=Akhu-Crossings.mp4
node reel.cjs | ffmpeg -y -v error -f rawvideo -s 1536x864 -pix_fmt rgba -framerate 20 -i - -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -an -crf 13 -preset veryfast -c:v libx264 -colorspace bt709 -color_trc bt709 -color_primaries bt709 -threads 4 -movflags +faststart "$out"
ffprobe -v error -show_entries stream=codec_name,nb_frames,duration "$out"
