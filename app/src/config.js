// Dados centralizados de contato e identificação.
// Altere estes valores para atualizar todo o site de uma vez.

export const siteConfig = {
  name: 'Victor Muniz',
  brandName: 'Victor Muniz',
  role: 'Desenvolvedor Web & Landing Pages',
  location: 'Joinville - SC',
  githubUrl: 'https://github.com/Muniiz01',

  // Substitua pelo seu número com DDI + DDD (apenas números)
  whatsappNumber: '5547999999999',
  whatsappMessage:
    'Olá Victor! Vi seu portfólio e gostaria de conversar sobre uma landing page.',

  // Substitua pelo seu e-mail profissional
  email: 'contato@victormuniz.dev',
  emailSubject: 'Orçamento de Landing Page',
};

export function getWhatsAppUrl() {
  const text = encodeURIComponent(siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

export function getMailtoUrl() {
  const subject = encodeURIComponent(siteConfig.emailSubject);
  return `mailto:${siteConfig.email}?subject=${subject}`;
}
