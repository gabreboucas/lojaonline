# 📋 Script de Formulários MakeForm - GBS Streetwear

## Descrição Geral
Configurações e scripts prontos para integrar o MakeForm no site GBS Streetwear com 5 formulários estratégicos para capturar leads, feedback e aumentar engajamento.

---

## 🛠️ Instalação Básica

### 1. Script de Integração Global (HTML/Next.js)

Adicione este script no arquivo `app/layout.tsx` ou em um componente que envolva todo o site:

```html
<!-- MakeForm Global Script -->
<script src="https://makeform.io/js/widget.js"></script>

<!-- Configuração Global de Estilos -->
<script>
  window.MakeFormConfig = {
    brandColor: '#1a1a1a', // Preto GBS
    accentColor: '#ffffff',
    borderRadius: '8px',
    fontFamily: 'sans-serif'
  };
</script>
```

### 2. Adicionar ao Componente React (Next.js)

```typescript
// components/makeform-provider.tsx
'use client'

import { useEffect } from 'react'

export function MakeFormProvider() {
  useEffect(() => {
    // Carregar script do MakeForm
    const script = document.createElement('script')
    script.src = 'https://makeform.io/js/widget.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return null
}
```

Adicione no layout.tsx:
```tsx
import { MakeFormProvider } from '@/components/makeform-provider'

export default function RootLayout() {
  return (
    <html>
      <body>
        <MakeFormProvider />
        {children}
      </body>
    </html>
  )
}
```

---

## 📋 FORMULÁRIO 1: Contato

### ID do Formulário
```
ZnRKRk5l
```

### Link do Formulário
```
https://makeform.ai/f/ZnRKRk5l
```

### Configuração JSON

```json
{
  "name": "GBS Streetwear - Contato",
  "description": "Formulário de contato direto com a equipe",
  "theme": "dark",
  "sections": [
    {
      "title": "Entre em Contato",
      "description": "Dúvidas? Sugestões? Estamos aqui para ajudar!",
      "fields": [
        {
          "type": "text",
          "name": "fullName",
          "label": "Seu Nome",
          "placeholder": "Como você prefere ser chamado?",
          "required": true,
          "validation": "name"
        },
        {
          "type": "email",
          "name": "email",
          "label": "E-mail",
          "placeholder": "seu@email.com",
          "required": true,
          "validation": "email"
        },
        {
          "type": "phone",
          "name": "phone",
          "label": "Telefone/WhatsApp",
          "placeholder": "(85) 98765-4321",
          "required": false,
          "validation": "phone"
        },
        {
          "type": "select",
          "name": "subject",
          "label": "Assunto",
          "required": true,
          "options": [
            { "value": "duvida", "label": "Dúvida sobre Produtos" },
            { "value": "pedido", "label": "Acompanhamento de Pedido" },
            { "value": "devolucao", "label": "Devolução/Troca" },
            { "value": "parceria", "label": "Oportunidade de Parceria" },
            { "value": "outro", "label": "Outro" }
          ]
        },
        {
          "type": "textarea",
          "name": "message",
          "label": "Mensagem",
          "placeholder": "Conte-nos como podemos ajudar...",
          "required": true,
          "minLength": 10,
          "maxLength": 1000
        }
      ]
    }
  ],
  "settings": {
    "submitButtonText": "Enviar Mensagem",
    "successMessage": "Obrigado! Sua mensagem foi enviada. Responderemos em breve! 🎉",
    "redirectUrl": "https://seusite.com/obrigado",
    "requiredFieldsMessage": "Preencha todos os campos obrigatórios",
    "webhook": "https://seusite.com/api/webhooks/makeform-contact"
  }
}
```

### Código de Inserção (Embed)

```html
<!-- Adicone em: components/contact-section.tsx ou página de contato -->
<iframe 
  src="https://makeform.ai/f/ZnRKRk5l" 
  style="width:100%; height:600px; border:none; border-radius:8px;"
  title="GBS Streetwear - Contato"
/>
```

**Ou com o container div:**

```html
<div id="makeform-contact" />

<script>
  if (window.MakeForm) {
    MakeForm.createForm('ZnRKRk5l', {
      container: '#makeform-contact',
      theme: 'dark'
    })
  }
</script>
```

---

## 📋 FORMULÁRIO 2: Newsletter

### ID do Formulário
```
form_newsletter_gbs_002
```

### Configuração JSON

```json
{
  "name": "GBS Streetwear - Newsletter",
  "description": "Inscreva-se para novidades e promoções exclusivas",
  "theme": "minimal",
  "inline": true,
  "sections": [
    {
      "title": "Fique por Dentro das Novidades",
      "description": "Receba as últimas coleções, dicas de moda e descontos exclusivos direto no seu e-mail",
      "fields": [
        {
          "type": "email",
          "name": "email",
          "label": "Seu E-mail",
          "placeholder": "seu@email.com",
          "required": true,
          "validation": "email"
        },
        {
          "type": "checkbox",
          "name": "interests",
          "label": "Qual seu interesse?",
          "required": false,
          "options": [
            { "value": "promocoes", "label": "🎉 Promoções e Descontos" },
            { "value": "lancamentos", "label": "🆕 Novos Lançamentos" },
            { "value": "dicas", "label": "💡 Dicas de Estilo" },
            { "value": "eventos", "label": "🎪 Eventos e Colaborações" }
          ]
        },
        {
          "type": "checkbox",
          "name": "terms",
          "label": "Concordo em receber comunicações da GBS Streetwear",
          "required": true
        }
      ]
    }
  ],
  "settings": {
    "submitButtonText": "Inscrever-se",
    "successMessage": "Bem-vindo! Verifique seu e-mail para confirmar a inscrição 📧",
    "requiredFieldsMessage": "E-mail é obrigatório",
    "webhook": "https://seusite.com/api/webhooks/makeform-newsletter",
    "integrations": [
      {
        "service": "mailchimp",
        "apiKey": "YOUR_MAILCHIMP_API_KEY",
        "listId": "YOUR_MAILCHIMP_LIST_ID"
      },
      {
        "service": "zapier",
        "webhookUrl": "https://hooks.zapier.com/hooks/catch/YOUR_ZAPIER_ID"
      }
    ]
  }
}
```

### Código de Inserção (Newsletter Section)

```html
<!-- components/newsletter-section-enhanced.tsx -->
<section className="py-12 bg-gradient-to-r from-slate-900 to-slate-800">
  <div className="container mx-auto px-4">
    <div className="text-center mb-8">
      <h2 className="text-3xl font-bold text-white">Fique por Dentro</h2>
      <p className="text-white/70 mt-2">Receba novidades e descontos exclusivos</p>
    </div>
    <div id="makeform-newsletter" className="max-w-md mx-auto" />
  </div>
</section>

<script>
  if (window.MakeForm) {
    MakeForm.createForm('form_newsletter_gbs_002', {
      container: '#makeform-newsletter',
      theme: 'dark',
      inline: true
    })
  }
</script>
```

---

## 📋 FORMULÁRIO 3: Avaliação de Produtos

### ID do Formulário
```
form_review_gbs_003
```

### Configuração JSON

```json
{
  "name": "GBS Streetwear - Avaliação de Produto",
  "description": "Compartilhe sua experiência com nossos produtos",
  "theme": "light",
  "sections": [
    {
      "title": "Sua Opinião Importa!",
      "description": "Ajude outros clientes com sua avaliação",
      "fields": [
        {
          "type": "text",
          "name": "productName",
          "label": "Nome do Produto (ex: Camiseta Minimal Preta)",
          "placeholder": "Qual produto você quer avaliar?",
          "required": true
        },
        {
          "type": "text",
          "name": "orderNumber",
          "label": "Número do Pedido",
          "placeholder": "#GSB123456789",
          "required": false
        },
        {
          "type": "rating",
          "name": "overallRating",
          "label": "Avaliação Geral",
          "required": true,
          "maxScore": 5,
          "labels": ["Péssimo", "Ruim", "Bom", "Muito Bom", "Excelente"]
        },
        {
          "type": "checkboxGroup",
          "name": "aspects",
          "label": "Como foi a sua experiência?",
          "required": false,
          "options": [
            { "value": "qualidade", "label": "✓ Excelente Qualidade" },
            { "value": "conforto", "label": "✓ Muito Confortável" },
            { "value": "design", "label": "✓ Design Incrível" },
            { "value": "entrega", "label": "✓ Entrega Rápida" },
            { "value": "embalagem", "label": "✓ Embalagem Legal" }
          ]
        },
        {
          "type": "textarea",
          "name": "review",
          "label": "Sua Avaliação",
          "placeholder": "Conte sua opinião sobre o produto...",
          "required": true,
          "minLength": 20
        },
        {
          "type": "checkbox",
          "name": "authorize",
          "label": "Autorizo usar minha avaliação no site",
          "required": false
        },
        {
          "type": "text",
          "name": "reviewerName",
          "label": "Seu Nome (para publicação)",
          "placeholder": "Como você quer ser creditado?",
          "required": false
        }
      ]
    }
  ],
  "settings": {
    "submitButtonText": "Enviar Avaliação",
    "successMessage": "Obrigado pela sua avaliação! Ela nos ajuda a melhorar cada vez mais 🙏",
    "webhook": "https://seusite.com/api/webhooks/makeform-review"
  }
}
```

---

## 📋 FORMULÁRIO 4: Consultoria de Estilo

### ID do Formulário
```
form_style_consult_gbs_004
```

### Configuração JSON

```json
{
  "name": "GBS Streetwear - Consultoria de Estilo",
  "description": "Receba recomendações personalizadas de produtos",
  "theme": "dark",
  "sections": [
    {
      "title": "Descubra Seu Estilo",
      "description": "Responda algumas perguntas e receba recomendações personalizadas",
      "fields": [
        {
          "type": "text",
          "name": "fullName",
          "label": "Seu Nome",
          "required": true
        },
        {
          "type": "email",
          "name": "email",
          "label": "E-mail",
          "required": true
        },
        {
          "type": "select",
          "name": "gender",
          "label": "Gênero",
          "options": [
            { "value": "masculino", "label": "Masculino" },
            { "value": "feminino", "label": "Feminino" },
            { "value": "outro", "label": "Outro" },
            { "value": "Prefiro não informar", "label": "Prefiro não informar" }
          ]
        },
        {
          "type": "select",
          "name": "size",
          "label": "Seu Tamanho",
          "required": true,
          "options": [
            { "value": "P", "label": "P (Pequeno)" },
            { "value": "M", "label": "M (Médio)" },
            { "value": "G", "label": "G (Grande)" },
            { "value": "GG", "label": "GG (Extra Grande)" },
            { "value": "nao_sei", "label": "Não tenho certeza" }
          ]
        },
        {
          "type": "checkboxGroup",
          "name": "stylePreference",
          "label": "Qual seu estilo?",
          "required": true,
          "options": [
            { "value": "minimalista", "label": "Minimalista" },
            { "value": "urbano", "label": "Urbano" },
            { "value": "casual", "label": "Casual" },
            { "value": "sporty", "label": "Sporty" },
            { "value": "vintage", "label": "Vintage" }
          ]
        },
        {
          "type": "checkboxGroup",
          "name": "colors",
          "label": "Suas cores favoritas",
          "required": false,
          "options": [
            { "value": "preto", "label": "⬛ Preto" },
            { "value": "branco", "label": "⚪ Branco" },
            { "value": "cinza", "label": "⚫ Cinza" },
            { "value": "cores", "label": "🎨 Cores Vibrantes" }
          ]
        },
        {
          "type": "textarea",
          "name": "additionalInfo",
          "label": "Conte-nos mais sobre você",
          "placeholder": "Alguma preferência especial ou restrição?",
          "required": false
        }
      ]
    }
  ],
  "settings": {
    "submitButtonText": "Receber Recomendações",
    "successMessage": "Perfeito! Você receberá recomendações personalizadas no seu e-mail em breve 📧",
    "webhook": "https://seusite.com/api/webhooks/makeform-style-consult",
    "integrations": [
      {
        "service": "zapier",
        "action": "crm_entry"
      }
    ]
  }
}
```

---

## 📋 FORMULÁRIO 5: Acompanhamento de Pedido

### ID do Formulário
```
form_order_tracking_gbs_005
```

### Configuração JSON

```json
{
  "name": "GBS Streetwear - Rastreamento de Pedido",
  "description": "Acompanhe seu pedido e receba atualizações",
  "theme": "minimal",
  "sections": [
    {
      "title": "Cadê Meu Pedido?",
      "description": "Digite seu número de pedido para receber atualizações",
      "fields": [
        {
          "type": "text",
          "name": "orderNumber",
          "label": "Número do Pedido",
          "placeholder": "#GBS123456789",
          "required": true,
          "pattern": "^#?[A-Z]{3}\\d{9}$"
        },
        {
          "type": "email",
          "name": "email",
          "label": "E-mail da Compra",
          "required": true
        },
        {
          "type": "checkbox",
          "name": "notifications",
          "label": "Desejo receber notificações de atualizações por e-mail",
          "required": false
        }
      ]
    }
  ],
  "settings": {
    "submitButtonText": "Rastrear Pedido",
    "successMessage": "Pedido encontrado! Verifique seu e-mail para os detalhes 📦",
    "webhook": "https://seusite.com/api/webhooks/makeform-tracking"
  }
}
```

---

## 🔗 Scripts de Integração por Página

### Script para Page.tsx (Homepage)

```typescript
// app/page.tsx
'use client'

import dynamic from 'next/dynamic'

const NewsletterSection = dynamic(() => import('@/components/newsletter-section-enhanced'), {
  loading: () => <div className="h-64" />
})

export default function HomePage() {
  return (
    <div>
      {/* ... outros componentes ... */}
      <NewsletterSection />
    </div>
  )
}
```

### Script para Página de Contato

```typescript
// app/contact/page.tsx
'use client'

import { useEffect } from 'react'

export default function ContactPage() {
  useEffect(() => {
    if (window.MakeForm) {
      window.MakeForm.createForm('form_contact_gbs_001', {
        container: '#makeform-contact',
        theme: 'dark'
      })
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Entre em Contato</h1>
        <div id="makeform-contact" />
      </div>
    </div>
  )
}
```

---

## 🔌 Webhook Handler (API Route)

### Criar arquivo: `app/api/webhooks/makeform/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const { formId, fields, timestamp } = data

    // Log para verificar
    console.log(`📋 Formulário recebido: ${formId}`)
    console.log('Dados:', fields)

    // Redirecionar para o handler específico
    switch (formId) {
      case 'form_contact_gbs_001':
        return handleContactForm(fields)
      case 'form_newsletter_gbs_002':
        return handleNewsletterForm(fields)
      case 'form_review_gbs_003':
        return handleReviewForm(fields)
      case 'form_style_consult_gbs_004':
        return handleStyleForm(fields)
      case 'form_order_tracking_gbs_005':
        return handleTrackingForm(fields)
      default:
        return NextResponse.json({ error: 'Formulário desconhecido' }, { status: 400 })
    }
  } catch (error) {
    console.error('Erro ao processar webhook:', error)
    return NextResponse.json({ error: 'Erro ao processar' }, { status: 500 })
  }
}

async function handleContactForm(fields: any) {
  // Enviar e-mail
  // Salvar no banco de dados
  // Integração com CRM
  console.log('Contato:', fields.fullName)
  return NextResponse.json({ success: true })
}

async function handleNewsletterForm(fields: any) {
  // Adicionar à newsletter
  // Integrar com Mailchimp/SendGrid
  console.log('Newsletter:', fields.email)
  return NextResponse.json({ success: true })
}

async function handleReviewForm(fields: any) {
  // Salvar review
  // Verificar conteúdo
  console.log('Review:', fields.productName)
  return NextResponse.json({ success: true })
}

async function handleStyleForm(fields: any) {
  // Salvar preferências
  // Preparar recomendações
  console.log('Consultoria:', fields.email)
  return NextResponse.json({ success: true })
}

async function handleTrackingForm(fields: any) {
  // Buscar pedido no sistema
  // Enviar informações
  console.log('Rastreamento:', fields.orderNumber)
  return NextResponse.json({ success: true })
}
```

---

## 📊 Integrações Recomendadas

### Com Mailchimp (Newsletter)
```json
{
  "service": "mailchimp",
  "enabled": true,
  "apiKey": "YOUR_MAILCHIMP_API_KEY",
  "listId": "YOUR_LIST_ID",
  "tagsMapping": {
    "interests": "tags"
  }
}
```

### Com Zapier (Automação)
```json
{
  "service": "zapier",
  "enabled": true,
  "webhookUrl": "https://hooks.zapier.com/hooks/catch/YOUR_ID/YOUR_SECRET",
  "actions": [
    { "form": "form_contact_gbs_001", "action": "create_contact" },
    { "form": "form_newsletter_gbs_002", "action": "add_subscriber" },
    { "form": "form_review_gbs_003", "action": "save_review" }
  ]
}
```

### Com Google Sheets (Backup)
```json
{
  "service": "google_sheets",
  "enabled": true,
  "spreadsheetId": "YOUR_SHEET_ID",
  "sheets": {
    "form_contact_gbs_001": "Contatos",
    "form_newsletter_gbs_002": "Newsletter",
    "form_review_gbs_003": "Avaliações"
  }
}
```

---

## ✅ Checklist de Implementação

- [ ] Criar conta no MakeForm
- [ ] Copiar script global no layout.tsx
- [ ] Criar todos os 5 formulários
- [ ] Configurar webhooks
- [ ] Testar cada formulário
- [ ] Integrar Mailchimp
- [ ] Configurar Zapier
- [ ] Vincular com Google Sheets
- [ ] Treinar equipe
- [ ] Monitorar respostas

---

## 🚀 Como Usar

### Passo 1: Configurar MakeForm
1. Vá em makeform.io
2. Crie uma conta
3. Crie cada formulário seguindo as configurações JSON acima

### Passo 2: Obter IDs
- Copie o ID de cada formulário criado
- Substitua nos scripts acima

### Passo 3: Implementar no Site
- Cole o script global no layout
- Adicione os formulários nas páginas apropriadas
- Configure webhooks

### Passo 4: Testar
- Preencha cada formulário
- Verifique se os dados chegam nos webhooks
- Teste as integrações

---

**Criado em:** 30 de março de 2026
**Para:** GBS Streetwear MakeForm Integration
**Versão:** 1.0
**Status:** Pronto para implementação
