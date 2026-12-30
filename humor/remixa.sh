# so o som: bash remixa.sh N pasta nome FALA G  (a imagem ja filmada nao muda)
N=$1 E=$2 S=$3; python3 ep${N}_som.py $E/a44.wav >/dev/null
ffmpeg -nostdin -v error -y -i $E/v.mp4 -i build/ep$N.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart $S.mp4
python3 prova.py ep$N $E/a44.wav $S.mp4 $4 $5 & ffmpeg -nostdin -nostats -hide_banner -i $S.mp4 -vn -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I: |Peak:" & wait
