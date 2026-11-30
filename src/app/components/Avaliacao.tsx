'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calculator, CheckCircle2, CircleHelp, MessageCircle, Award, Plus, RotateCcw, Trash2, XCircle } from 'lucide-react';

type Amostra = { id: number; valor: string; area: string };
const inicial = (): Amostra[] => Array.from({ length: 3 }, (_, i) => ({ id: i + 1, valor: '', area: '' }));
const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 2 });
const numero = (value: string) => { const n = Number(value); return Number.isFinite(n) && n > 0 ? n : null; };

export default function Avaliacao() {
  const [titulo, setTitulo] = useState('');
  const [tipo, setTipo] = useState('Casa');
  const [areaAvaliada, setAreaAvaliada] = useState('');
  const [amostras, setAmostras] = useState<Amostra[]>(inicial);
  const [nextId, setNextId] = useState(4);
  const [nomeContato, setNomeContato] = useState('');
  const [telefoneContato, setTelefoneContato] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const resultado = useMemo(() => {
    const validas = amostras.map(a => {
      const valor = numero(a.valor), area = numero(a.area);
      return { ...a, metro: valor !== null && area !== null ? valor / area : null };
    }).filter((a): a is typeof a & { metro: number } => a.metro !== null);
    if (!validas.length) return { validas, mediaInicial: null, minimo: null, maximo: null, aceitas: [] as number[], mediaFinal: null };
    const mediaInicial = validas.reduce((s, a) => s + a.metro, 0) / validas.length;
    const minimo = mediaInicial * 0.8, maximo = mediaInicial * 1.2;
    const aceitas = validas.filter(a => a.metro >= minimo && a.metro <= maximo);
    const mediaFinal = aceitas.length ? aceitas.reduce((s, a) => s + a.metro, 0) / aceitas.length : null;
    return { validas, mediaInicial, minimo, maximo, aceitas: aceitas.map(a => a.id), mediaFinal };
  }, [amostras]);
  const total = resultado.mediaFinal !== null && numero(areaAvaliada) !== null ? resultado.mediaFinal * Number(areaAvaliada) : null;
  const update = (id: number, field: 'valor' | 'area', value: string) => setAmostras(old => old.map(a => a.id === id ? { ...a, [field]: value } : a));
  const limpar = () => { setTitulo(''); setTipo('Casa'); setAreaAvaliada(''); setAmostras(inicial()); setNextId(4); };
  const solicitarAvaliacao = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const linhas = [
      'Olá, Edison! Gostaria de solicitar uma avaliação profissional do meu imóvel.',
      'Nome: ' + nomeContato.trim(),
      'WhatsApp: ' + telefoneContato.trim(),
      'Localização: ' + localizacao.trim(),
      'Tipo: ' + tipo,
      titulo.trim() ? 'Imóvel: ' + titulo.trim() : '',
      numero(areaAvaliada) !== null ? 'Área: ' + areaAvaliada + ' m²' : '',
      total !== null ? 'Estimativa pela calculadora: ' + brl(total) : '',
      resultado.mediaFinal !== null ? 'Média comparativa: ' + brl(resultado.mediaFinal) + '/m²' : '',
      resultado.validas.length ? 'Amostras utilizadas: ' + resultado.aceitas.length + ' de ' + resultado.validas.length : '',
      'Gostaria de conversar sobre uma avaliação mais detalhada.'
    ].filter(Boolean);
    window.open('https://wa.me/5541984836669?text=' + encodeURIComponent(linhas.join('\\n')), '_blank', 'noopener,noreferrer');
  };
  const input = 'mt-2 w-full rounded-xl border border-[#d9d3c9] bg-white px-4 py-3 text-[#182b32] outline-none transition focus:border-[#a58253] focus:ring-2 focus:ring-[#a58253]/15';
  return <main className="min-h-screen bg-[#f5f2ec] text-[#182b32]">
    <header className="border-b border-[#e6e0d6] bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
      <Link href="/" className="text-lg font-bold tracking-tight">MEU<span className="text-[#a58253]">AGENTE</span><span className="block text-[9px] font-medium tracking-[.28em]">IMOBILIÁRIO</span></Link>
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#987447]"><ArrowLeft size={16}/> Voltar ao site</Link>
    </div></header>
    <section className="bg-[#182b32] px-5 py-12 text-white sm:px-8 sm:py-16"><div className="mx-auto max-w-6xl">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d9b78c]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[.2em] text-[#d9b78c]"><Calculator size={15}/> Ferramenta gratuita</div>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Avaliação comparativa <span className="text-[#d9b78c]">de imóveis</span></h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-white/75">Compare preços por metro quadrado, identifique valores fora da faixa de referência e obtenha uma estimativa de mercado em poucos passos.</p>
    </div></section>
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div className="space-y-7">
        <section className="rounded-2xl border border-[#e5ded3] bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1e9dd] text-sm font-bold text-[#987447]">01</span><h2 className="text-xl font-semibold">Imóvel que deseja avaliar</h2></div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="sm:col-span-2 text-sm font-medium">Identificação do imóvel <span className="font-normal text-slate-400">(opcional)</span><input className={input} value={titulo} onChange={e=>setTitulo(e.target.value)} placeholder="Ex.: Casa no bairro Água Verde" maxLength={120}/></label>
            <label className="text-sm font-medium">Tipo de imóvel<select className={input} value={tipo} onChange={e=>setTipo(e.target.value)}><option>Casa</option><option>Apartamento</option><option>Terreno</option><option>Comercial</option><option>Outro</option></select></label>
            <label className="text-sm font-medium">Área do imóvel (m²)<input className={input} type="number" min="0.01" step="any" value={areaAvaliada} onChange={e=>setAreaAvaliada(e.target.value)} placeholder="Ex.: 120"/></label>
          </div>
        </section>
        <section className="rounded-2xl border border-[#e5ded3] bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-2 flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1e9dd] text-sm font-bold text-[#987447]">02</span><h2 className="text-xl font-semibold">Imóveis comparativos</h2></div>
          <p className="mb-6 text-sm leading-6 text-slate-600">Insira o valor e a área de imóveis semelhantes. A planilha original permite até 15 amostras. Utilize imóveis da mesma região e com características comparáveis.</p>
          <div className="space-y-3">{amostras.map((a,i)=>{
            const valid = resultado.validas.find(v=>v.id===a.id);
            const aceito = valid && resultado.aceitas.includes(a.id);
            return <div key={a.id} className="rounded-xl border border-[#e8e2d9] bg-[#fcfbf8] p-4">
              <div className="mb-3 flex items-center justify-between gap-2"><span className="text-sm font-semibold">Amostra {i+1}</span><div className="flex items-center gap-2">{valid && (aceito ? <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700"><CheckCircle2 size={14}/> Aceita</span> : <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700"><XCircle size={14}/> Fora da faixa</span>)}<button type="button" aria-label={'Remover amostra '+(i+1)} disabled={amostras.length===1} onClick={()=>setAmostras(old=>old.filter(x=>x.id!==a.id))} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-700 disabled:opacity-30"><Trash2 size={16}/></button></div></div>
              <div className="grid gap-3 sm:grid-cols-2"><label className="text-xs font-medium text-slate-600">Valor do imóvel (R$)<input className={input} type="number" min="0.01" step="any" value={a.valor} onChange={e=>update(a.id,'valor',e.target.value)} placeholder="Ex.: 650000"/></label><label className="text-xs font-medium text-slate-600">Área (m²)<input className={input} type="number" min="0.01" step="any" value={a.area} onChange={e=>update(a.id,'area',e.target.value)} placeholder="Ex.: 120"/></label></div>
              <p className="mt-3 text-right text-xs text-slate-500">Valor por m²: <strong className="text-[#182b32]">{valid ? brl(valid.metro) : '—'}</strong></p>
            </div>;
          })}</div>
          <button type="button" disabled={amostras.length>=15} onClick={()=>{setAmostras(old=>[...old,{id:nextId,valor:'',area:''}]);setNextId(id=>id+1);}} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#b8a88e] px-5 py-3 text-sm font-semibold text-[#85653c] transition hover:bg-[#f7f1e8] disabled:cursor-not-allowed disabled:opacity-40"><Plus size={18}/> Adicionar comparativo ({amostras.length}/15)</button>
        </section>
        <button type="button" onClick={limpar} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#182b32]"><RotateCcw size={16}/> Limpar todos os campos</button>
      </div>
      <aside className="lg:sticky lg:top-6"><section className="overflow-hidden rounded-2xl border border-[#e5ded3] bg-white shadow-sm">
        <div className="bg-[#182b32] p-6 text-white"><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#d9b78c]">Resultado da avaliação</p><p className="mt-5 text-sm text-white/70">Valor estimado do imóvel</p><p className="mt-2 break-words text-3xl font-semibold tracking-tight">{total !== null ? brl(total) : '—'}</p><p className="mt-3 text-xs leading-5 text-white/60">{total === null ? 'Preencha a área do imóvel e ao menos uma amostra válida para obter o resultado.' : 'Estimativa calculada automaticamente com base nas amostras aceitas.'}</p></div>
        <div className="space-y-4 p-6">
          <div className="flex justify-between gap-3 text-sm"><span className="text-slate-500">Média inicial / m²</span><strong>{resultado.mediaInicial !== null ? brl(resultado.mediaInicial) : '—'}</strong></div>
          <div className="flex justify-between gap-3 text-sm"><span className="text-slate-500">Limite inferior (−20%)</span><strong>{resultado.minimo !== null ? brl(resultado.minimo) : '—'}</strong></div>
          <div className="flex justify-between gap-3 text-sm"><span className="text-slate-500">Limite superior (+20%)</span><strong>{resultado.maximo !== null ? brl(resultado.maximo) : '—'}</strong></div>
          <div className="border-t border-[#eee7de] pt-4"><p className="text-xs text-slate-500">Média final das amostras aceitas / m²</p><p className="mt-1 text-2xl font-semibold text-[#987447]">{resultado.mediaFinal !== null ? brl(resultado.mediaFinal) : '—'}</p></div>
          <div className="flex justify-between gap-3 rounded-xl bg-[#f5f2ec] p-3 text-sm"><span>Amostras aceitas</span><strong>{resultado.aceitas.length} de {resultado.validas.length}</strong></div>
          <p className="flex gap-2 text-xs leading-5 text-slate-500"><CircleHelp size={17} className="mt-0.5 shrink-0"/> O método considera amostras com valor por m² dentro de ±20% da média inicial, conforme a planilha de referência.</p>
        </div>
      </section>
      <div className="mt-4 rounded-xl border border-[#e5ded3] bg-[#fffdf9] p-5 text-xs leading-6 text-slate-600"><strong className="block text-sm text-[#182b32]">Importante</strong> Esta calculadora oferece uma estimativa orientativa pelo método comparativo simplificado. Não substitui vistoria, análise de mercado completa ou laudo técnico de avaliação imobiliária.</div>
      <section className="mt-5 rounded-2xl border border-[#e5ded3] bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#987447]">Atendimento personalizado</p>
        <h2 className="mt-2 text-xl font-semibold">Solicite uma avaliação profissional</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">Quer uma análise mais detalhada do valor do seu imóvel? Envie sua solicitação diretamente ao Edison pelo WhatsApp.</p>
        <form onSubmit={solicitarAvaliacao} className="mt-5 space-y-4">
          <label className="block text-sm font-medium">Seu nome *<input className={input} required maxLength={100} value={nomeContato} onChange={e=>setNomeContato(e.target.value)} placeholder="Nome completo" autoComplete="name"/></label>
          <label className="block text-sm font-medium">Seu WhatsApp *<input className={input} required type="tel" maxLength={30} value={telefoneContato} onChange={e=>setTelefoneContato(e.target.value)} placeholder="(41) 99999-9999" autoComplete="tel"/></label>
          <label className="block text-sm font-medium">Cidade e bairro do imóvel *<input className={input} required maxLength={120} value={localizacao} onChange={e=>setLocalizacao(e.target.value)} placeholder="Ex.: Curitiba, Água Verde"/></label>
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d9b78c] px-4 py-4 text-sm font-semibold text-[#182b32] transition hover:bg-[#cfa979]"><MessageCircle size={19}/> Solicitar pelo WhatsApp <ArrowRight size={16}/></button>
        </form>
        <p className="mt-3 text-xs leading-5 text-slate-500">O WhatsApp abrirá com sua mensagem pronta, incluindo a estimativa quando disponível. Você confirma o envio. Os dados não são armazenados neste site.</p>
      </section>
      <section className="mt-5 overflow-hidden rounded-2xl border border-[#e5ded3] bg-white shadow-sm">
        <div className="bg-[#f1e9dd] px-6 py-5"><div className="flex items-center gap-3"><Award size={28} className="text-[#987447]"/><div><p className="text-xs font-semibold uppercase tracking-[.14em] text-[#987447]">Qualificação profissional</p><h2 className="mt-1 text-lg font-semibold">Experiência em avaliação imobiliária</h2></div></div></div>
        <div className="space-y-3 p-6 text-sm">
          <p className="font-semibold">Edison Tadeo de Oliveira</p>
          <p className="text-slate-600">CRECI 6ª Região/PR nº 23.196, conforme certificado apresentado.</p>
          <p className="text-slate-600">Certificado de Registro de Avaliador Imobiliário COFECI nº 18.000, emitido em 25/05/2016, referente ao Cadastro Nacional de Avaliadores Imobiliários (CNAI) e à emissão de Parecer Técnico de Avaliação Mercadológica (PTAM).</p>
          <p className="rounded-lg bg-[#f8f5ef] p-3 text-xs leading-5 text-slate-600">Documento histórico: o certificado apresentado tinha validade de três anos a partir da emissão. A situação atual do registro profissional e do CNAI não foi verificada.</p>
        </div>
      </section>
      </aside>
    </div>
  </main>;
}
