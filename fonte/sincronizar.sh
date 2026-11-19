#!/bin/bash
# copia o deck montado para a pasta da prévia local (o servidor do preview não alcança /Volumes)
rsync -a --delete --copy-links --exclude fonte --exclude src --exclude .git "/Volumes/hd caique becker/Mac Caique/Projetos/planejador-comercial-75lab/" "${1:?pasta de destino}/"
