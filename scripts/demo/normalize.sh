#!/usr/bin/env bash
# Turns the raw Playwright clips in out/demo/clips into the 1080p30 H.264 assets used by demo-video/.
# The AI clip skips the model wait (raw seconds 14 to 32 play at 8x). Needs ffmpeg.
set -euo pipefail
C=out/demo/clips
A=demo-video/assets
F="scale=1920:1080:flags=lanczos,fps=30,format=yuv420p"
E="-an -c:v libx264 -crf 17 -preset medium -movflags +faststart"
mkdir -p "$A"
ffmpeg -v error -y -i $C/play.webm -vf "$F" $E $A/play.mp4
ffmpeg -v error -y -i $C/edit.webm -vf "$F" $E $A/edit.mp4
ffmpeg -v error -y -i $C/ai.webm -filter_complex "[0:v]split=3[a][b][c];[a]trim=0:14,setpts=PTS-STARTPTS[v1];[b]trim=14:32,setpts=(PTS-STARTPTS)/8[v2];[c]trim=32,setpts=PTS-STARTPTS[v3];[v1][v2][v3]concat=n=3:v=1:a=0,$F[o]" -map "[o]" $E $A/ai.mp4
ffmpeg -v error -y -i $C/export.webm -i $C/export-run.webm -filter_complex "[0:v]$F[a];[1:v]$F[b];[a][b]concat=n=2:v=1:a=0[o]" -map "[o]" $E $A/export.mp4
