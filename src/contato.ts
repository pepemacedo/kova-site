/** Quem entra por um endereço de canal (/insta, /whats) já chega com a origem escrita na mensagem, que a pessoa vê antes de enviar. */
const ORIGEM: Record<string, string> = { "/insta": " pelo Instagram", "/whats": " pelo link do WhatsApp" };
const origem = ORIGEM[window.location.pathname.replace(/(\.html|\/)$/, "")] ?? "";

export const WHATSAPP = `https://wa.me/5511943562195?text=${encodeURIComponent(`Olá! Vi o site da Kova${origem} e quero conversar.`)}`;
