# Comando do vigia — colar numa conversa nova do Claude

Trabalhe na pasta C:\Users\Kaike\Documents\GitHub\zentrix-ponte. Monte um vigia da ponte: um script leve (PowerShell ou Node, sem GPU) que roda no meu PC, faz git pull a cada 2 minutos, le sortek/roteiros/FILA.md e procura roteiros novos em sortek/roteiros/ (episodio-XX-roteiro.md) ainda sem pasta correspondente sortek/episodio-XX gerada. Quando achar, gera o episodio em codigo no padrao do teste 01 preset leve, salva em sortek/episodio-XX, faz commit e push na main e registra o que fez em sortek/roteiros/LOG.md.

Regras: um episodio por vez, na ordem da fila. O episodio 01 ja esta sendo gerado em outra conversa: nao refaca o 01, so comece pelo 02 depois que sortek/episodio-01 existir na ponte. O vigia nao posta nada, nao apaga nada, e se der erro registra no LOG e para sem travar o PC. Me mostre como ligar e desligar o vigia com um clique, teste com um roteiro de exemplo de 10 segundos e confirme o tempo.
