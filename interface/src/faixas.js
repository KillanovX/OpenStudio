// PANDORA (versão gratuita) - Copyright (C) 2026 Suavi
// SPDX-License-Identifier: LicenseRef-PANDORA-Gratuito
// As faixas "O que esta tela faz" abriam sozinhas em toda tela e empurravam o conteúdo para baixo. Agora nascem FECHADAS:
// quem quer a explicação clica no "?" ao lado do título (o mesmo botão de antes), e a escolha continua sendo lembrada.
// Cada tela guarda a faixa numa chave própria (pandora.faixa.<tela> com "aberta"/"fechada", ou pandora_faixa_<tela> com
// true/false em JSON). Em vez de mudar as ~20 leituras, a chave que ainda não existe é lida como "fechada".
// o cartão "leia as configurações" do Início (pandora.faixa.leia_config) fica de fora: ele some no "Já li"
const TEXTO = /^pandora\.faixa\.(?!leia_config$)/;
const JSON_BOOL = /^pandora_faixa_/;

export function faixasFechadasPorPadrao() {
  try {
    const ler = Storage.prototype.getItem;
    Storage.prototype.getItem = function (chave) {
      const v = ler.call(this, chave);
      if (v !== null || this !== window.localStorage) return v;
      if (TEXTO.test(chave)) return "fechada";
      if (JSON_BOOL.test(chave)) return "false";
      return v;
    };
  } catch { /* navegador sem armazenamento: as faixas só abrem como antes */ }
}
