import html2canvas from 'html2canvas'

export async function capturarElemento(el: HTMLElement, escala = 2): Promise<Blob> {
  const canvas = await html2canvas(el, {
    scale: escala,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
    logging: false,
  })
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error('Falha ao gerar imagem'))
      },
      'image/png',
      1.0
    )
  })
}

export function baixarImagem(blob: Blob, nome = 'team-sorter.png'): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  a.click()
  URL.revokeObjectURL(url)
}

export async function copiarImagem(blob: Blob): Promise<void> {
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
}

export async function compartilharImagem(blob: Blob, nome = 'team-sorter.png'): Promise<boolean> {
  if (!navigator.share) return false
  const file = new File([blob], nome, { type: 'image/png' })
  if (!navigator.canShare?.({ files: [file] })) return false
  await navigator.share({ files: [file], title: 'Times Sorteados — Team Sorter' })
  return true
}

export function podeCopiarImagem(): boolean {
  return typeof ClipboardItem !== 'undefined' && !!navigator.clipboard?.write
}

export function podeCompartilhar(): boolean {
  return !!navigator.share
}
