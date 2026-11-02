import type { GoldenLesson } from './index';
import { lesson as g6s1uz } from './lessons/school-g6-s1.uz';
import { lesson as g8s4uz } from './lessons/school-g8-s4.uz';
import { lesson as g10s2uz } from './lessons/school-g10-s2.uz';
import { lesson as satAlgSystemsEn } from './lessons/sat-alg-systems-t.en';

/** Every golden lesson file, in curriculum order. Add new files here. */
export const GOLDEN_REGISTRY: GoldenLesson[] = [g6s1uz, g8s4uz, g10s2uz, satAlgSystemsEn];
