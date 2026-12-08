// Reinicia no primeiro quadro ao mudar a preferência e libera os recursos na desmontagem.
export function animar(desenhar: (quadro: number) => void, periodo: number): () => void {
  const preferencia = matchMedia('(prefers-reduced-motion: reduce)');
  let intervalo: ReturnType<typeof setInterval> | undefined;

  function atualizar() {
    clearInterval(intervalo);
    let quadro = 0;
    desenhar(quadro);
    if (!preferencia.matches) {
      intervalo = setInterval(() => desenhar(++quadro), periodo);
    }
  }

  preferencia.addEventListener('change', atualizar);
  atualizar();
  return () => {
    clearInterval(intervalo);
    preferencia.removeEventListener('change', atualizar);
  };
}
