import { 
  Home, 
  BookOpen, 
  BarChart2, 
  FolderKanban, 
  ClipboardList, 
  Settings,
  Users
} from 'lucide-react';

export interface MenuItem {
  id: string;
  path?: string;
  name: string;
  icon: any;
  isConfidential?: boolean;
  isGroup?: boolean;
  subItems?: { id: string; name: string; path: string; isConfidential?: boolean }[];
}

export const MENU_ITEMS: MenuItem[] = [
  { id: 'home', path: '/', name: 'HOME', icon: Home, isConfidential: false },
  {
    id: 'context_policy', name: 'CONTEXT OF ORG.', icon: BookOpen, isGroup: true,
    subItems: [
      { id: 'policy', path: '/policy', name: 'VISION, MISSION, POLICY' },
      { id: 'org_context', path: '/org-context', name: 'CONTEXT OF ORGANIZATION' },
      { id: 'stakeholders', path: '/stakeholders', name: 'INTERESTED PARTIES' },
    ]
  },
  {
    id: 'performance', name: 'PERFORMANCE EVALUATION', icon: BarChart2, isGroup: true,
    subItems: [
      { id: 'kpi_okr', path: '/kpi-okr', name: 'KPI / OKR TRACKING' },
      { id: 'mgmt_review', path: '/mgmt-review', name: 'MANAGEMENT REVIEW' },
    ]
  },
  {
    id: 'doc_control', name: 'DOCUMENT CONTROL', icon: FolderKanban, isGroup: true,
    subItems: [
      { id: 'dar_process', path: '/dar-process', name: 'PENDING APPROVALS' },
      { id: 'master_list', path: '/master-list', name: 'MASTER LIST' },
      { id: 'master_record', path: '/master-record', name: 'MASTER RECORD' },
      { id: 'external_doc', path: '/external-doc', name: 'EXTERNAL DOCUMENTS' },
    ]
  },
  {
    id: 'audit_mgmt', name: 'AUDIT MANAGEMENT', icon: ClipboardList, isGroup: true,
    subItems: [
      { id: 'audit_plan', path: '/audit-plan', name: 'AUDIT PLAN (YEARLY)' },
      { id: 'internal_audit', path: '/internal-audit', name: 'INTERNAL AUDIT REPORT' },
      { id: 'cb_audit', path: '/cb-audit', name: 'CB / AUTHORITY AUDIT' },
      { id: 'auditor_list', path: '/auditor-list', name: 'QUALIFIED AUDITORS' },
    ]
  },
  {
    id: 'setting', name: 'SETTING', icon: Settings, isGroup: true, isConfidential: true,
    subItems: [
      { id: 'user_permission', path: '/permissions', name: 'USER PERMISSIONS', isConfidential: true },
    ]
  }
];
