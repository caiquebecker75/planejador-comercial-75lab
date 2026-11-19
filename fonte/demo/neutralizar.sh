#!/bin/bash
# Tira o nome do cliente da interface antes dos prints. Desfazer: git checkout -- src/ui
set -e
cd ~/be2win-planejador
perl -0pi -e 's|BE<i>2</i>WIN|PLANEJADOR|g' src/ui/Marca.tsx
perl -0pi -e 's|Indústria e varejo vencem juntos|Cenários comerciais entre indústria e varejo|g' src/ui/Marca.tsx
perl -0pi -e 's|INTERFOOD|REDE ATLANTICO|g' src/ui/Marca.tsx
perl -0pi -e 's|Interfood|indústria|g' src/ui/painel.ts
echo "interface neutralizada"
