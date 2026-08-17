export type Country = {
  code: string;
  name: string;
  nationality: string;
  flag: string;
  suggested?: boolean;
};

export const COUNTRIES: Country[] = [
  { code: 'BR', name: 'Brasil', nationality: 'Brasileiro(a)', flag: '🇧🇷', suggested: true },
  { code: 'GB', name: 'Reino Unido', nationality: 'Britânico(a)', flag: '🇬🇧', suggested: true },
  { code: 'ES', name: 'Espanha', nationality: 'Espanhol(a)', flag: '🇪🇸', suggested: true },
  { code: 'AD', name: 'Andorra', nationality: 'Andorrano(a)', flag: '🇦🇩' },
  { code: 'AE', name: 'Emirados Árabes Unidos', nationality: 'Emiradense', flag: '🇦🇪' },
  { code: 'AF', name: 'Afeganistão', nationality: 'Afegão(ã)', flag: '🇦🇫' },
  { code: 'AG', name: 'Antígua e Barbuda', nationality: 'Antiguano(a)', flag: '🇦🇬' },
  { code: 'AI', name: 'Anguila', nationality: 'Anguilano(a)', flag: '🇦🇮' },
  { code: 'AR', name: 'Argentina', nationality: 'Argentino(a)', flag: '🇦🇷' },
  { code: 'AU', name: 'Austrália', nationality: 'Australiano(a)', flag: '🇦🇺' },
  { code: 'BE', name: 'Bélgica', nationality: 'Belga', flag: '🇧🇪' },
  { code: 'CA', name: 'Canadá', nationality: 'Canadense', flag: '🇨🇦' },
  { code: 'CH', name: 'Suíça', nationality: 'Suíço(a)', flag: '🇨🇭' },
  { code: 'CL', name: 'Chile', nationality: 'Chileno(a)', flag: '🇨🇱' },
  { code: 'CO', name: 'Colômbia', nationality: 'Colombiano(a)', flag: '🇨🇴' },
  { code: 'DE', name: 'Alemanha', nationality: 'Alemão(ã)', flag: '🇩🇪' },
  { code: 'FR', name: 'França', nationality: 'Francês(a)', flag: '🇫🇷' },
  { code: 'IT', name: 'Itália', nationality: 'Italiano(a)', flag: '🇮🇹' },
  { code: 'JP', name: 'Japão', nationality: 'Japonês(a)', flag: '🇯🇵' },
  { code: 'MX', name: 'México', nationality: 'Mexicano(a)', flag: '🇲🇽' },
  { code: 'NL', name: 'Países Baixos', nationality: 'Neerlandês(a)', flag: '🇳🇱' },
  { code: 'PT', name: 'Portugal', nationality: 'Português(a)', flag: '🇵🇹' },
  { code: 'US', name: 'Estados Unidos', nationality: 'Americano(a)', flag: '🇺🇸' },
  { code: 'UY', name: 'Uruguai', nationality: 'Uruguaio(a)', flag: '🇺🇾' },
];

export function countryByCode(code: string) {
  return COUNTRIES.find((item) => item.code === code) ?? COUNTRIES[0];
}
