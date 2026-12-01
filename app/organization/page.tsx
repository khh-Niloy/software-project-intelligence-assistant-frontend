import Link from 'next/link';
import { OrganizationMembersView } from '../../components/OrganizationMembersView';

export default function OrganizationPage() {
  return <main className="min-h-screen bg-[#eef2f9] p-4 sm:p-6"><div className="mx-auto mb-3 max-w-5xl"><Link href="/" className="text-xs font-medium text-slate-500 hover:text-slate-900">← Workspace</Link></div><div className="mx-auto h-[calc(100vh-5rem)] max-w-5xl"><OrganizationMembersView /></div></main>;
}
