import { Ban, Eye, Edit, CheckSquare, Award } from 'lucide-react';
import { PermissionLevel } from './types';
import { COLORS } from '../../constants/theme';

export const PERMISSION_LEVELS: PermissionLevel[] = [
  { level: 0, label: 'No Access', icon: Ban, color: COLORS.slate, bg: COLORS.bgMain },
  { level: 1, label: 'Viewer', icon: Eye, color: COLORS.darkBlue, bg: `${COLORS.darkBlue}20` },
  { level: 2, label: 'Editor', icon: Edit, color: COLORS.orange, bg: `${COLORS.orange}20` },
  { level: 3, label: 'Verifier', icon: CheckSquare, color: COLORS.lilac, bg: `${COLORS.lilac}20` },
  { level: 4, label: 'Approver', icon: Award, color: COLORS.olive, bg: `${COLORS.olive}20` },
];
