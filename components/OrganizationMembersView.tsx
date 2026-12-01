'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Crown, Mail, ShieldCheck, UserPlus, Users } from 'lucide-react';
import { fetchOrganizationMembers, inviteOrganizationMember, updateOrganizationMemberRole } from '../lib/api';

type Member = { _id: string; name: string; email: string; role: 'admin' | 'member' };

export function OrganizationMembersView() {
  const [members, setMembers] = useState<Member[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);

  const reload = async () => {
    try {
      const result = await fetchOrganizationMembers();
      setMembers(result.members);
      setIsAdmin(result.currentUserRole === 'admin');
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to load members');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void reload(); }, []);

  const invite = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setNotice('');
    try {
      await inviteOrganizationMember(email);
      setEmail('');
      setNotice('Invitation email sent.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invitation failed');
    }
  };

  const changeRole = async (member: Member) => {
    setError('');
    try {
      await updateOrganizationMemberRole(member._id, member.role === 'admin' ? 'member' : 'admin');
      await reload();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Role update failed');
    }
  };

  const adminCount = members.filter(member => member.role === 'admin').length;

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-[28px] md:rounded-[34px] border border-white/90 bg-white/80 shadow-[0_25px_70px_rgba(115,130,165,0.12)] backdrop-blur-2xl">
      <div className="min-h-0 flex-1 overflow-y-auto bg-[radial-gradient(ellipse_70%_60%_at_18%_8%,rgba(215,232,255,0.7),transparent_60%),radial-gradient(ellipse_65%_65%_at_90%_20%,rgba(255,238,226,0.7),transparent_55%)] p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-5xl space-y-5 sm:space-y-6">
          <section className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white/65 p-5 shadow-[0_16px_45px_rgba(115,130,165,0.09)] backdrop-blur-xl sm:p-7">
            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-blue-200/35 blur-3xl" />
            <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-700"><Users className="h-3 w-3" /> Team workspace</span>
                <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Your people, in one place.</h1>
                <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">Invite teammates and choose who can manage access across your organization.</p>
              </div>
              <div className="flex gap-2.5">
                <div className="min-w-[108px] rounded-2xl border border-white/90 bg-white/80 px-4 py-3 shadow-sm"><p className="text-2xl font-bold text-slate-900">{loading ? '—' : members.length}</p><p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-400">Members</p></div>
                <div className="min-w-[108px] rounded-2xl border border-white/90 bg-white/80 px-4 py-3 shadow-sm"><p className="text-2xl font-bold text-slate-900">{loading ? '—' : adminCount}</p><p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-400">Admins</p></div>
              </div>
            </div>
          </section>

          {error && <p role="alert" className="rounded-xl border border-rose-100 bg-rose-50/95 p-3 text-sm text-rose-700 shadow-sm">{error}</p>}
          {notice && <p className="rounded-xl border border-emerald-100 bg-emerald-50/95 p-3 text-sm text-emerald-700 shadow-sm">{notice}</p>}

          {isAdmin && <section className="rounded-[24px] border border-white/90 bg-white/75 p-5 shadow-[0_12px_35px_rgba(115,130,165,0.08)] backdrop-blur-xl sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-600"><UserPlus className="h-5 w-5" /></div>
              <div className="min-w-0 flex-1"><h2 className="text-sm font-bold text-slate-900">Bring someone into the team</h2><p className="mt-1 text-xs text-slate-500">They’ll receive a secure invitation link by email.</p></div>
              <form onSubmit={invite} className="flex w-full gap-2 sm:max-w-md">
                <div className="relative min-w-0 flex-1"><Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@company.com" className="w-full rounded-xl border border-slate-200/90 bg-white/90 py-2.5 pl-9 pr-3 text-xs text-slate-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100" /></div>
                <button className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-blue-700"><span>Invite</span><ArrowUpRight className="h-3.5 w-3.5" /></button>
              </form>
            </div>
          </section>}

          <section className="overflow-hidden rounded-[24px] border border-white/90 bg-white/75 shadow-[0_12px_35px_rgba(115,130,165,0.08)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-slate-100/80 px-5 py-4 sm:px-6">
              <div><h2 className="text-sm font-bold text-slate-900">Team members</h2><p className="mt-1 text-[11px] text-slate-500">People with access to your organization.</p></div>
              <span className="rounded-full border border-slate-200/80 bg-white/80 px-2.5 py-1 text-[10px] font-medium text-slate-500">{loading ? 'Loading' : `${members.length} total`}</span>
            </div>
            {loading ? <div className="space-y-3 p-5">{[0, 1, 2].map(item => <div key={item} className="h-[68px] animate-pulse rounded-2xl bg-slate-100/80" />)}</div> : members.length === 0 ? <div className="px-6 py-12 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-500"><Users className="h-5 w-5" /></div><p className="mt-3 text-sm font-semibold text-slate-800">Your team starts here</p><p className="mt-1 text-xs text-slate-500">Send an invitation to add your first teammate.</p></div> : <ul className="space-y-2 p-3 sm:p-4">
              {members.map((member, index) => <li key={member._id} className="group flex items-center gap-3 rounded-2xl border border-transparent bg-white/60 px-3 py-3 transition hover:border-white hover:bg-white/90 hover:shadow-sm sm:px-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] text-xs font-bold ${index % 3 === 0 ? 'bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700' : index % 3 === 1 ? 'bg-gradient-to-br from-rose-100 to-orange-100 text-rose-700' : 'bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-700'}`}>{member.name.trim().split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase()).join('')}</div>
                <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-800 sm:text-sm">{member.name}</p><p className="mt-0.5 truncate text-[11px] text-slate-500">{member.email}</p></div>
                <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold capitalize ${member.role === 'admin' ? 'border-violet-100 bg-violet-50/80 text-violet-700' : 'border-slate-200 bg-white/80 text-slate-500'}`}>{member.role === 'admin' ? <Crown className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}{member.role}</span>
                {isAdmin && <button onClick={() => void changeRole(member)} className="ml-1 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold text-blue-600 opacity-80 transition hover:bg-blue-50 hover:opacity-100">{member.role === 'admin' ? 'Make member' : 'Make admin'}</button>}
              </li>)}
            </ul>}
          </section>
          <p className="flex items-center justify-center gap-1.5 pb-1 text-[10px] text-slate-400"><ShieldCheck className="h-3 w-3 text-emerald-600" /> Organization access is managed securely by admins.</p>
        </div>
      </div>
    </div>
  );
}
