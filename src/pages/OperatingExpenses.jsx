import { useEffect, useState } from 'react';
import { Bot, Cloud, Diskette, Mail, Sparkle, Users } from '../components/icons';
import { Delta, FootNote, SlideHeader, Stat, StatStrip } from '../components/ui';

// Tipo de cambio USD→MXN. Se consulta en vivo al abrir la slide (APIs públicas sin clave, con CORS):
// primero Frankfurter (referencia del BCE, día hábil), si falla open.er-api. Si las dos fallan,
// se usa este respaldo fijo (FIX Banxico) y la nota al pie lo dice.
const USD_MXN_RESPALDO = { valor: 17.978, fecha: '7 oct 2026', fuente: 'FIX Banxico, respaldo sin conexión' };

const FUENTES_TC = [
    {
        url: 'https://api.frankfurter.dev/v1/latest?base=USD&symbols=MXN',
        leer: (d) => ({ valor: d?.rates?.MXN, fecha: d?.date, fuente: 'BCE vía Frankfurter' }),
    },
    {
        url: 'https://open.er-api.com/v6/latest/USD',
        leer: (d) => ({ valor: d?.rates?.MXN, fecha: d?.time_last_update_utc?.slice(5, 16), fuente: 'ExchangeRate-API' }),
    },
];

const useTipoDeCambio = () => {
    const [tc, setTc] = useState({ ...USD_MXN_RESPALDO, cargando: true });
    useEffect(() => {
        const ctrl = new AbortController();
        (async () => {
            for (const f of FUENTES_TC) {
                try {
                    const res = await fetch(f.url, { signal: ctrl.signal });
                    if (!res.ok) continue;
                    const r = f.leer(await res.json());
                    if (Number.isFinite(r.valor) && r.valor > 0) {
                        setTc({ ...r, cargando: false });
                        return;
                    }
                } catch (err) {
                    if (err.name === 'AbortError') return;
                }
            }
            setTc({ ...USD_MXN_RESPALDO, cargando: false });
        })();
        return () => ctrl.abort();
    }, []);
    return tc;
};

// Cada concepto trae `prev`: el monto del reporte anterior, en su misma moneda.
// Al actualizar el mes: pasa `amount` a `prev`, captura el nuevo `amount` y mueve PERIODO.
const PERIODO = { actual: 'noviembre 2026', anterior: 'octubre 2026' };

// Interruptor accesible para incluir o excluir un concepto de las sumas.
const Switch = ({ checked, onChange, label }) => (
    <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        title={checked ? 'Incluido en la suma' : 'Excluido de la suma'}
        onClick={onChange}
        className={`relative inline-flex h-4 w-7 shrink-0 cursor-pointer items-center rounded-full transition-colors ${checked ? 'bg-accent' : 'bg-line'}`}
    >
        <span className={`inline-block size-3 rounded-full bg-panel shadow transition-transform ${checked ? 'translate-x-3.5' : 'translate-x-0.5'}`} />
    </button>
);

export const OperatingExpenses = () => {
    const tc = useTipoDeCambio();
    const USD_MXN = tc.valor;
    // Conceptos apagados con el switch: dejan de contar en todas las sumas de la slide.
    const [excluidos, setExcluidos] = useState(() => new Set());
    const toggleConcepto = (name) => setExcluidos((prev) => {
        const next = new Set(prev);
        if (next.has(name)) next.delete(name); else next.add(name);
        return next;
    });

    const expenses = [
        {
            name: "Servicio en la nube Vultr",
            amount: 86.40,
            prev: 86.40,
            currency: "USD",
            period: "Mensual",
            description: "Alojamiento de plataformas, base de datos y archivos.",
            status: "Pagado",
            icon: Cloud
        },
        {
            name: "Nómina",
            amount: 35000.00,
            prev: 35000.00,
            currency: "MXN",
            period: "Mensual",
            description: "Compensación del equipo de Funcionalidad Tecnológica.",
            status: "Pagado",
            icon: Users
        },
        {
            name: "Resend (Envío de correos)",
            amount: 340.00,
            prev: 340.00,
            currency: "MXN",
            period: "Mensual",
            description: "Servicio de infraestructura de correo electrónico.",
            status: "Pagado",
            icon: Mail
        },
        {
            name: "Gemini API",
            amount: 100.00,
            prev: 4.32,
            currency: "MXN",
            period: "Variable",
            description: "Servicios de Inteligencia Artificial para aplicaciones.",
            status: "Versión Pro",
            icon: Sparkle
        },
        {
            name: "Claude Max (2 cuentas)",
            amount: 3680.00,
            prev: 3680.00,
            currency: "MXN",
            period: "Mensual",
            description: "Asistente de IA para desarrollo (Claude Code). 2 cuentas del área.",
            status: "Versión Max",
            icon: Bot
        },
        {
            name: "R2 Object Storage (S3 compatible)",
            amount: 0,
            prev: 0,
            currency: "USD",
            period: "Mensual",
            description: "Almacenamiento de objetos en la nube.",
            status: "Pagado",
            icon: Diskette
        }
    ];

    const money = (n) => n.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    // Todo se suma en pesos: los montos en USD se convierten con el FIX.
    const toMXN = (e) => (e.currency === "USD" ? e.amount * USD_MXN : e.amount);
    const prevMXN = (e) => (e.currency === "USD" ? e.prev * USD_MXN : e.prev);
    const pesos = (n) => `$${money(n)}`;

    const pct = (n, total) => (total ? (n / total * 100).toFixed(1) : '0.0');

    const incluidos = expenses.filter((e) => !excluidos.has(e.name));
    const recurrentes = incluidos.filter((e) => e.period !== "Único");
    const unicos = incluidos.filter((e) => e.period === "Único");

    const totalMonthlyMXN = recurrentes.reduce((acc, curr) => acc + toMXN(curr), 0);
    const prevMonthlyMXN = recurrentes.reduce((acc, curr) => acc + prevMXN(curr), 0);
    const totalOneTimeMXN = unicos.reduce((acc, curr) => acc + toMXN(curr), 0);
    const esIA = (e) => e.name.startsWith('Gemini') || e.name.startsWith('Claude');
    const totalIA = incluidos.filter(esIA).reduce((acc, e) => acc + toMXN(e), 0);
    const prevIA = incluidos.filter(esIA).reduce((acc, e) => acc + prevMXN(e), 0);

    // Barras de magnitud, un solo tono, ordenadas de mayor a menor (solo lo activado).
    const maxAmount = Math.max(0, ...recurrentes.map(toMXN));
    const ranking = [...recurrentes].sort((a, b) => toMXN(b) - toMXN(a));

    return (
        <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-4 py-10 sm:px-7 md:py-14">
            <SlideHeader
                number="05"
                eyebrow="costos"
                title="Gastos operativos"
                description={`Inversión y costos fijos del departamento en ${PERIODO.actual}, comparados con ${PERIODO.anterior}.`}
            />

            <StatStrip className="grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col gap-2 cell-divider px-5 py-5 max-lg:col-span-2">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-dim">Total mensual</p>
                    <p className="flex items-baseline gap-2.5">
                        <span className="num text-4xl font-medium tracking-tight">${money(totalMonthlyMXN)}</span>
                        <span className="num text-sm text-muted">MXN</span>
                        <Delta value={totalMonthlyMXN} prev={prevMonthlyMXN} format={pesos} invert />
                    </p>
                    <p className="text-xs text-dim">
                        <span className="num">{recurrentes.length}</span> conceptos recurrentes{excluidos.size > 0 && <> · <span className="num">{excluidos.size}</span> excluido{excluidos.size === 1 ? '' : 's'}</>} · {PERIODO.anterior}: <span className="num">{pesos(prevMonthlyMXN)}</span>
                    </p>
                </div>
                <Stat label="Gasto único" value={`$${money(totalOneTimeMXN)}`} hint={`${unicos.length} concepto`} />
                <Stat
                    label="Anualizado"
                    value={`$${money(totalMonthlyMXN * 12)}`}
                    hint={<>proyección · <Delta value={totalMonthlyMXN * 12} prev={prevMonthlyMXN * 12} format={pesos} invert /></>}
                />
                <Stat
                    label="Herramientas IA"
                    value={`$${money(totalIA)}`}
                    hint={<>{pct(totalIA, totalMonthlyMXN)}% del mes · <Delta value={totalIA} prev={prevIA} format={pesos} invert /></>}
                    accent
                />
            </StatStrip>

            <div className="flex flex-col gap-4 rounded-lg border border-line glass p-5">
                <h2 className="text-sm font-semibold">Peso de cada concepto en el gasto mensual</h2>
                <div className="flex flex-col gap-2.5">
                    {ranking.map((expense) => (
                        <div key={expense.name} className="grid grid-cols-[13rem_1fr] items-center gap-3 sm:grid-cols-[13rem_1fr_9rem]">
                            <div className="flex min-w-0 items-center gap-2.5">
                                <expense.icon className="size-4 shrink-0 text-accent" />
                                <span className="truncate text-xs">{expense.name}</span>
                            </div>
                            <div className="h-3 min-w-[3px] rounded-[3px] bg-accent" style={{ width: `${maxAmount ? toMXN(expense) / maxAmount * 100 : 0}%` }} />
                            <div className="num flex items-baseline gap-3 text-[11px] max-sm:col-span-2 max-sm:justify-end">
                                <span>${money(toMXN(expense))}</span>
                                <span className="text-dim">{pct(toMXN(expense), totalMonthlyMXN)}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-line glass">
                <table className="w-full min-w-[960px] border-collapse">
                    <thead>
                        <tr className="bg-panel-2 font-mono text-[10px] uppercase tracking-wide text-dim">
                            <th scope="col" className="border-b border-line py-2 pl-4 pr-1 text-left font-normal">Suma</th>
                            <th scope="col" className="border-b border-line px-2 py-2 text-left font-normal">Concepto</th>
                            <th scope="col" className="border-b border-line px-2 py-2 text-left font-normal">Descripción</th>
                            <th scope="col" className="border-b border-line px-2 py-2 text-left font-normal">Periodicidad</th>
                            <th scope="col" className="border-b border-line px-2 py-2 text-left font-normal">Estado</th>
                            <th scope="col" className="border-b border-line px-2 py-2 text-right font-normal">{PERIODO.anterior}</th>
                            <th scope="col" className="border-b border-line px-4 py-2 text-right font-normal">{PERIODO.actual} (MXN)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.map((expense) => {
                            const activo = !excluidos.has(expense.name);
                            return (
                            <tr key={expense.name} className={`border-b border-line-soft transition-colors hover:bg-panel-2 ${activo ? '' : 'opacity-45'}`}>
                                <td className="py-2 pl-4 pr-1">
                                    <Switch checked={activo} onChange={() => toggleConcepto(expense.name)} label={`Incluir ${expense.name} en la suma`} />
                                </td>
                                <td className="px-2 py-2">
                                    <span className="flex items-center gap-2.5 text-xs">
                                        <expense.icon className="size-4 shrink-0 text-accent" />
                                        {expense.name}
                                    </span>
                                </td>
                                <td className="px-2 py-2 text-xs text-muted">{expense.description}</td>
                                <td className="px-2 py-2">
                                    <span className="inline-flex rounded bg-panel-2 px-2 py-0.5 text-[10px] text-muted">{expense.period}</span>
                                </td>
                                <td className={`px-2 py-2 text-[11px] ${expense.status ? 'text-muted' : 'text-faint'}`}>{expense.status || '—'}</td>
                                <td className="num whitespace-nowrap px-2 py-2 text-right text-xs text-muted">
                                    {pesos(prevMXN(expense))}
                                    <span className="block"><Delta value={toMXN(expense)} prev={prevMXN(expense)} format={pesos} invert /></span>
                                </td>
                                <td className="num px-4 py-2 text-right text-xs">
                                    <span className={activo ? '' : 'line-through'}>${money(toMXN(expense))}</span>
                                    {expense.currency === "USD" && (
                                        <span className="block text-[10px] text-dim">{money(expense.amount)} USD × {USD_MXN.toFixed(4)}</span>
                                    )}
                                </td>
                            </tr>
                            );
                        })}
                    </tbody>
                    <tfoot>
                        <tr className="bg-panel-2">
                            <td className="border-t border-line px-4 py-2.5 text-xs font-semibold" colSpan={5}>{excluidos.size ? 'Total mensual (solo lo activado)' : 'Total mensual'}</td>
                            <td className="num border-t border-line px-2 py-2.5 text-right text-xs text-muted">{pesos(prevMonthlyMXN)}</td>
                            <td className="num border-t border-line px-4 py-2.5 text-right text-xs text-accent">${money(totalMonthlyMXN)}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <FootNote>montos en mxn · usd convertidos a {tc.cargando ? 'tipo de cambio en consulta…' : <>${USD_MXN.toFixed(4)} ({tc.fuente}, {tc.fecha})</>} · el gasto único no suma al total mensual · los conceptos apagados no entran en ninguna suma · en gastos, ▲ es más costo</FootNote>
        </div>
    );
};
