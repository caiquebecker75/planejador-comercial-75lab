# Como os prints da plataforma foram feitos

Os prints em `assets/shots/` saíram da plataforma de verdade (repositório
`be2win-planejador`), rodando em modo de desenvolvimento, com a base do cliente
trocada por um portfólio fictício. Nenhum nome, marca ou rede real aparece.

```bash
cd ~/be2win-planejador
node <este diretório>/sanear.mjs      # troca marcas, produtos e redes por nomes fictícios
npx vite --port 5188 --strictPort     # sobe o app
node <este diretório>/prints.mjs      # abre cada seção e salva os prints
git checkout -- src/data src/ui       # DESFAZ tudo: a base real volta
```

Além da base, dois arquivos de interface são neutralizados antes do print (e
restaurados depois pelo mesmo `git checkout`):

- `src/ui/Marca.tsx`: a marca do cliente vira "PLANEJADOR" e o cliente analisado
  vira "REDE ATLANTICO";
- `src/ui/painel.ts`: as menções ao nome do fornecedor viram "indústria".

**Regra:** nunca rodar o build ou o deploy da plataforma com a base saneada no
diretório. Restaure antes (`git status` tem de voltar limpo).

Depois, as imagens são reduzidas para a apresentação:

```bash
for f in shots/*.jpg; do sips -Z 1900 -s formatOptions 72 "$f" --out "assets/shots/$(basename $f)"; done
```
