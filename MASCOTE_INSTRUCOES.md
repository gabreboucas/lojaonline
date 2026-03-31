# 🎉 Integração do Mascote e Logo - Instruções

## O que foi modificado:

✅ **Scroll do Chatbot**: Corrigido e agora está totalmente funcional e escrolável
✅ **Logo do GBs**: Adicionada no header (navigation bar)
✅ **Mascote no Banner**: Exibido no lado direito do hero section (banner)
✅ **Mascote no Chatbot**: Aparece na cabeça do chat como avatar

## 📁 Como adicionar o mascote:

O sistema está configurado para procurar o mascote em: `/public/mascote.webp`

### Opção 1: Usar o vídeo MP4 (recomendado para animação)
1. Renomeie o arquivo `mascote-de-caveira-com-barba-grande-em-um-estilo-d.mp4` para `mascote.mp4`
2. Copie para a pasta: `public/mascote.mp4`
3. Os navegadores modernos exibirão como vídeo no banner e no chatbot

### Opção 2: Converter para WebP/PNG (recomendado para carregamento rápido)
1. Exporte um frame do vídeo como imagem PNG ou WebP
2. Redimensione para ~400x400px
3. Nomeie como `mascote.webp` ou `mascote.png`
4. Copie para a pasta: `public/mascote.webp`
5. Se usar .png, atualize os caminhos em:
   - `components/chatbot.tsx` (linha ~157)
   - `components/hero-section.tsx` (linha ~44)
   - De: `/mascote.webp` para: `/mascote.png`

### Opção 3: Usar ambos (vídeo como fallback)
Deixe ambos os arquivos na pasta `public/` - o sistema usará automaticamente o disponível.

## 📍 Locais onde o mascote aparece:

1. **Header/Logo**: Arquivo `/public/gbs-logo.svg` (já está pronto)
2. **Hero Banner**: Lado direito do banner - `/public/mascote.webp`
3. **Chatbot Avatar**: Cabeça do chat - `/public/mascote.webp`
4. **Chatbot Ícone Botão**: Flutuante - usa o ícone MessageCircle (pode customizar)

## 🎨 Personalizações possíveis:

Se quiser alterar o tamanho ou estilo do mascote, edite:

**Hero Section** (`components/hero-section.tsx`):
```
w-72 h-72  // Tamanho: 288px (pode ajustar)
rounded-full  // Formato circular
border-2 border-background/20  // Borda
```

**Chatbot** (`components/chatbot.tsx`):
```
h-8 w-8  // Tamanho: 32px
rounded-full  // Formato circular
```

## ✨ Resultado final:

- ✅ Chat com scroll suave e responsivo
- ✅ Logo profissional no header
- ✅ Mascote em destaque no banner
- ✅ Mascote como avatar do chatbot
- ✅ Tudo otimizado para mobile

Qualquer dúvida sobre o processo, é só chamar! 🚀
