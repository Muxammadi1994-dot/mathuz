import { z } from 'zod';

/** Who runs the service — shown under every legal text. The admin fills it in on /admin/legal. */
export const OPERATOR_FIELDS = [
  'name',
  'inn',
  'address',
  'phone',
  'email',
  'account',
  'bank',
  'mfo',
] as const;
export type OperatorField = (typeof OPERATOR_FIELDS)[number];
export type Operator = Record<OperatorField, string>;

export const NO_OPERATOR = Object.fromEntries(OPERATOR_FIELDS.map((k) => [k, ''])) as Operator;

const text = (max: number) => z.string().trim().max(max);
const digits = (re: RegExp) =>
  z
    .string()
    .transform((s) => s.replace(/\s/g, ''))
    .refine((s) => s === '' || re.test(s));

/** Every field may be empty (saved bit by bit); what is typed must look right. */
export const operatorSchema = z.object({
  name: text(150),
  /** STIR (9 digits) or a person's JShShIR (14 digits) */
  inn: digits(/^(\d{9}|\d{14})$/),
  address: text(250),
  phone: z
    .string()
    .trim()
    .refine((s) => s === '' || /^\+?[\d\s()-]{7,20}$/.test(s)),
  email: z
    .string()
    .trim()
    .refine((s) => s === '' || z.string().email().safeParse(s).success),
  account: digits(/^\d{20}$/),
  bank: text(150),
  mfo: digits(/^\d{5}$/),
});

/** An offer without these is not an offer: nobody could tell who the contract is with. */
export const REQUIRED_TO_PUBLISH: OperatorField[] = ['name', 'inn', 'address', 'phone'];
export const missingToPublish = (o: Operator) => REQUIRED_TO_PUBLISH.filter((k) => !o[k]);
