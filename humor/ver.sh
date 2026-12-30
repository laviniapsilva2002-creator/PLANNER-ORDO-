# folha de contato: bash ver.sh tempos colunas saida.jpg
H=${3%/*}/_v; rm -rf $H; NODE_PATH=$(npm root -g) node ../canal-catolico/serie/filma.cjs ${PG:-ep1.html} $H $1 && montage $H/*.jpg -resize ${4:-420}x -geometry +3+3 -tile ${2}x -background '#333' $3
