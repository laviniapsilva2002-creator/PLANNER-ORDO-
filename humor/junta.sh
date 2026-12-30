# acha erro de sintaxe e nome repetido entre os arquivos de um episodio: bash junta.sh N
for f in $(grep -o 'src="[^"]*"' ep$1.html | cut -d'"' -f2 | grep -v imgs.js); do cat $f; echo; done > build/junta.js; node --check build/junta.js 2>&1 | grep -E "Error|^const|^let" | cut -c1-200
