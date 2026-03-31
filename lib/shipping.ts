export interface AddressData {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
  erro?: boolean
}

export async function fetchAddressByCep(cep: string): Promise<AddressData | null> {
  const cleanCep = cep.replace(/\D/g, "")
  
  if (cleanCep.length !== 8) {
    return null
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
    const data = await response.json()
    
    if (data.erro) {
      return null
    }
    
    return data
  } catch {
    return null
  }
}

export function calculateShipping(state: string, city: string): number {
  // Frete grátis para Manaus, Amazonas
  if (state === "AM" && city.toLowerCase().includes("manaus")) {
    return 0
  }

  // Região Norte
  const northernStates = ["AC", "AP", "AM", "PA", "RO", "RR", "TO"]
  if (northernStates.includes(state)) {
    return 35.90
  }

  // Região Nordeste
  const northeastStates = ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"]
  if (northeastStates.includes(state)) {
    return 39.90
  }

  // Região Centro-Oeste
  const centralWestStates = ["DF", "GO", "MT", "MS"]
  if (centralWestStates.includes(state)) {
    return 34.90
  }

  // Região Sudeste
  const southeastStates = ["ES", "MG", "RJ", "SP"]
  if (southeastStates.includes(state)) {
    return 29.90
  }

  // Região Sul
  const southStates = ["PR", "RS", "SC"]
  if (southStates.includes(state)) {
    return 32.90
  }

  return 45.90
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

export function formatCep(value: string): string {
  const cleaned = value.replace(/\D/g, "")
  if (cleaned.length <= 5) {
    return cleaned
  }
  return `${cleaned.slice(0, 5)}-${cleaned.slice(5, 8)}`
}

export function formatPhone(value: string): string {
  const cleaned = value.replace(/\D/g, "")
  if (cleaned.length <= 2) {
    return cleaned
  }
  if (cleaned.length <= 7) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`
  }
  return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7, 11)}`
}
