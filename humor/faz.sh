# episodio inteiro: bash faz.sh N pasta nome-do-arquivo FALA G
N=$1 E=$2 S=$3; export NODE_PATH=$(npm root -g); rm -rf $E/fr
(node ../canal-catolico/serie/filma.cjs ep$N.html $E/fr && ffmpeg -v error -y -framerate 30 -i $E/fr/%05d.jpg -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p $E/v.mp4) & python3 ep${N}_som.py $E/a44.wav & (sleep 1; node ../canal-catolico/serie/filma.cjs ep$N.html $E/capa -1 && cp $(ls $E/capa/*.jpg|head -1) $S-capa.jpg) & wait
ffmpeg -v error -y -i $E/v.mp4 -i build/ep$N.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart $S.mp4
python3 prova.py ep$N $E/a44.wav $S.mp4 $4 $5 & ffmpeg -nostdin -nostats -hide_banner -i $S.mp4 -vf scale=270:-2,blackdetect=d=0.2,freezedetect=n=0.0005:d=0.7 -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "black_start|freeze_|I: |Peak:|rror" | tail -12 & wait; ls -la $S.mp4 | awk '{print $5}'; rm -rf $E/fr
