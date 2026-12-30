# episodio inteiro + folha de quadros, um de cada vez: bash monta.sh N pasta nome FALA G passo colunas
export G=$5; exec 9>/tmp/monta.lock; flock 9
python3 ep${1}_som.py $2/a44.wav > /dev/null || exit 1
bash faz.sh $1 $2 $3 $4 $5 > $2/faz.txt 2>&1; ffmpeg -nostdin -v error -y -i $3.mp4 -vf "select='not(mod(n,$6))',scale=230:-1,tile=$7x4" -frames:v 1 -vsync vfr $2/fim.jpg; tail -${8:-20} $2/faz.txt
