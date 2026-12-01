import { z } from 'zod';

const AREAS_VALIDAS = ['Front-end', 'Back-end', 'Dados', 'QA', 'Design'] as const;
const SENIORIDADES_VALIDAS = ['Estágio', 'Júnior', 'Pleno'] as const;

export const EsquemaDaVaga = z.object({
  titulo: z
    .string()
    .trim()
    .min(5, 'O título precisa ter pelo menos 5 caracteres.')
    .max(120, 'O título pode ter no máximo 120 caracteres.'),
  area: z.enum(AREAS_VALIDAS, {
    errorMap: () => ({ message: 'Selecione uma área válida.' }),
  }),
  senioridade: z.enum(SENIORIDADES_VALIDAS, {
    errorMap: () => ({ message: 'Selecione uma senioridade válida.' }),
  }),
  local: z
    .string()
    .trim()
    .min(2, 'Informe a cidade ou se é remoto.')
    .max(60, 'O local pode ter no máximo 60 caracteres.'),
  aceitaIniciante: z.boolean().default(false),
  descricao: z
    .string()
    .trim()
    .min(20, 'A descrição precisa ter pelo menos 20 caracteres.')
    .max(2000, 'A descrição pode ter no máximo 2000 caracteres.'),
});

export const EsquemaDaEmpresa = z.object({
  nome: z
    .string()
    .trim()
    .min(2, 'O nome precisa ter pelo menos 2 caracteres.')
    .max(80, 'O nome pode ter no máximo 80 caracteres.'),
  site: z
    .string()
    .trim()
    .url('Informe uma URL válida começando com https://.')
    .refine((valor) => valor.startsWith('https://'), {
      message: 'O endereço do site deve começar com https://.',
    }),
  sobre: z
    .string()
    .trim()
    .min(20, 'Conte sobre a empresa com pelo menos 20 caracteres.')
    .max(600, 'O texto pode ter no máximo 600 caracteres.'),
});

export const EsquemaDoLogin = z.object({
  email: z.string().trim().email('Informe um e-mail válido.'),
  senha: z.string().min(6, 'A senha precisa ter pelo menos 6 caracteres.'),
});

export const EsquemaDoCadastro = z.object({
  nome: z
    .string()
    .trim()
    .min(3, 'Seu nome precisa ter pelo menos 3 caracteres.')
    .max(80, 'O nome pode ter no máximo 80 caracteres.'),
  email: z.string().trim().email('Informe um e-mail válido.'),
  senha: z
    .string()
    .min(8, 'A senha precisa ter pelo menos 8 caracteres.')
    .max(72, 'A senha pode ter no máximo 72 caracteres.'),
});

export const EsquemaDaCandidatura = z.object({
  habilidades: z
    .array(z.string().trim().min(1))
    .max(20, 'Escolha no máximo 20 habilidades.')
    .default([]),
});
