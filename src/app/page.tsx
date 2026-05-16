"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  Users,
  ShieldCheck,
  Coins,
  Clock3,
  Plus,
  House,
  CreditCard,
  CheckCircle2,
  XCircle,
  Sparkles,
  BarChart3,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const members = [
  { name: "María López", status: "Pagado", amount: "$100 USDC" },
  { name: "Carlos Rivera", status: "Pagado", amount: "$100 USDC" },
  { name: "Ana Martínez", status: "Pendiente", amount: "$100 USDC" },
  { name: "José Ramos", status: "Atrasado", amount: "$100 USDC" },
];

const payments = [
  { date: "05 Jun", user: "María López", detail: "Aporte mensual confirmado", status: "Confirmado" },
  { date: "05 Jun", user: "Carlos Rivera", detail: "Pago recibido en contrato", status: "Confirmado" },
  { date: "04 Jun", user: "Smart Contract", detail: "Pozo liberado a beneficiario", status: "On-chain" },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Pagado: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    Pendiente: "bg-sky-500/10 text-sky-300 border-sky-500/20",
    Atrasado: "bg-rose-500/10 text-rose-300 border-rose-500/20",
    Confirmado: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    "On-chain": "bg-violet-500/10 text-violet-300 border-violet-500/20",
  };

  return <Badge className={`border ${styles[status]}`}>{status}</Badge>;
}

function Landing() {
  const benefits = [
    {
      icon: ShieldCheck,
      title: "Transparencia total",
      text: "Cada aporte queda registrado en blockchain.",
    },
    {
      icon: Coins,
      title: "Protección contra inflación",
      text: "Ahorro usando stablecoins como USDC.",
    },
    {
      icon: Clock3,
      title: "Pagos automáticos",
      text: "El contrato inteligente gestiona los ciclos.",
    },
    {
      icon: Users,
      title: "Ahorro comunitario seguro",
      text: "Inspirado en pasanakus, tandas y juntas.",
    },
  ];

  return (
    <section className="relative overflow-hidden px-6 py-20">
      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[130px]" />
      <div className="absolute right-0 top-32 -z-10 h-80 w-80 rounded-full bg-sky-500/20 blur-[110px]" />

      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <Badge className="border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-emerald-300">
            <Sparkles className="mr-2 h-4 w-4" />
            Fintech Web3 para Latinoamérica
          </Badge>

          <div>
            <h1 className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
              El ahorro colectivo latinoamericano, ahora sobre blockchain.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Ronda moderniza el pasanaku digital con grupos de ahorro, aportes en USDC,
              transparencia on-chain y liquidación automática.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button className="h-12 rounded-2xl bg-emerald-400 px-7 text-slate-950 hover:bg-emerald-300">
              Crear Ronda <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" className="h-12 rounded-2xl border-white/10 bg-white/5 px-7 text-white hover:bg-white/10">
              Unirme a una Ronda
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-emerald-500/10 backdrop-blur-xl"
        >
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Ronda activa</p>
                <h3 className="text-2xl font-semibold text-white">Familia Andina</h3>
              </div>
              <Badge className="bg-emerald-400/10 text-emerald-300">Activa</Badge>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="border-white/10 bg-white/[0.03]">
                <CardContent className="p-5">
                  <p className="text-sm text-slate-400">Pozo mensual</p>
                  <p className="mt-2 text-3xl font-semibold text-white">$800</p>
                  <p className="text-sm text-emerald-300">8 miembros · 100 USDC</p>
                </CardContent>
              </Card>

              <Card className="border-white/10 bg-white/[0.03]">
                <CardContent className="p-5">
                  <p className="text-sm text-slate-400">Próximo beneficiario</p>
                  <p className="mt-2 text-xl font-semibold text-white">Ana Martínez</p>
                  <p className="text-sm text-slate-400">Ciclo 4 de 8</p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6">
              <div className="mb-3 flex justify-between text-sm">
                <span className="text-slate-400">Progreso del ciclo</span>
                <span className="text-emerald-300">50%</span>
              </div>
              <Progress value={50} className="h-3 bg-white/10" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-20 grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-4">
        {benefits.map((item) => (
          <Card key={item.title} className="border-white/10 bg-white/[0.04] shadow-xl shadow-black/20">
            <CardContent className="p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Dashboard() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm text-emerald-300">Dashboard principal</p>
          <h2 className="text-3xl font-semibold text-white">Ronda Comunidad Latina</h2>
          <p className="mt-2 text-slate-400">Gestiona aportes, miembros, turnos y pagos on-chain.</p>
        </div>
        <Button className="rounded-2xl bg-emerald-400 text-slate-950 hover:bg-emerald-300">
          Depositar aporte
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Integrantes", value: "8", icon: Users, detail: "6 pagados este ciclo" },
          { title: "Monto mensual", value: "$100", icon: CreditCard, detail: "USDC por miembro" },
          { title: "Pozo actual", value: "$600", icon: Coins, detail: "75% recaudado" },
          { title: "Próximo beneficiario", value: "Ana", icon: Sparkles, detail: "Ciclo 4 de 8" },
        ].map((stat) => (
          <Card key={stat.title} className="border-white/10 bg-white/[0.04]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">{stat.title}</p>
                <stat.icon className="h-5 w-5 text-emerald-300" />
              </div>
              <p className="mt-4 text-3xl font-semibold text-white">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-400">{stat.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card className="border-white/10 bg-white/[0.04]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <BarChart3 className="h-5 w-5 text-emerald-300" />
              Progreso del ciclo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-3 flex justify-between text-sm">
              <span className="text-slate-400">Ciclo 4 de 8</span>
              <span className="text-emerald-300">75%</span>
            </div>
            <Progress value={75} className="h-4 bg-white/10" />

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <CheckCircle2 className="mb-2 h-5 w-5 text-emerald-300" />
                <p className="text-2xl font-semibold text-white">6</p>
                <p className="text-sm text-slate-400">Pagados</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Clock3 className="mb-2 h-5 w-5 text-sky-300" />
                <p className="text-2xl font-semibold text-white">1</p>
                <p className="text-sm text-slate-400">Pendiente</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <XCircle className="mb-2 h-5 w-5 text-rose-300" />
                <p className="text-2xl font-semibold text-white">1</p>
                <p className="text-sm text-slate-400">Atrasado</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/[0.04]">
          <CardHeader>
            <CardTitle className="text-white">Estado de miembros</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {members.map((member) => (
              <div key={member.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div>
                  <p className="font-medium text-white">{member.name}</p>
                  <p className="text-sm text-slate-400">{member.amount}</p>
                </div>
                <StatusBadge status={member.status} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6 border-white/10 bg-white/[0.04]">
        <CardHeader>
          <CardTitle className="text-white">Historial de pagos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {payments.map((payment) => (
            <div key={payment.detail} className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:grid-cols-[90px_1fr_auto] md:items-center">
              <p className="text-sm text-slate-400">{payment.date}</p>
              <div>
                <p className="font-medium text-white">{payment.user}</p>
                <p className="text-sm text-slate-400">{payment.detail}</p>
              </div>
              <StatusBadge status={payment.status} />
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}

function CreateGroup() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <p className="text-sm text-emerald-300">Crear Grupo</p>
      <h2 className="text-3xl font-semibold text-white">Configura una nueva Ronda</h2>
      <p className="mt-2 text-slate-400">Define las reglas de tu pasanaku digital.</p>

      <Card className="mt-6 border-white/10 bg-white/[0.04]">
        <CardContent className="space-y-5 p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-slate-300">Nombre del grupo</Label>
              <Input placeholder="Ej. Ronda Familia 2026" className="rounded-2xl border-white/10 bg-white/5 text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">Número de integrantes</Label>
              <Input type="number" placeholder="8" className="rounded-2xl border-white/10 bg-white/5 text-white" />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-slate-300">Monto mensual</Label>
              <Input type="number" placeholder="100" className="rounded-2xl border-white/10 bg-white/5 text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">Stablecoin</Label>
              <Select defaultValue="usdc">
                <SelectTrigger className="rounded-2xl border-white/10 bg-white/5 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usdc">USDC</SelectItem>
                  <SelectItem value="usdt">USDT</SelectItem>
                  <SelectItem value="dai">DAI</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-slate-300">Frecuencia de pago</Label>
            <Select defaultValue="monthly">
              <SelectTrigger className="rounded-2xl border-white/10 bg-white/5 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Semanal</SelectItem>
                <SelectItem value="biweekly">Quincenal</SelectItem>
                <SelectItem value="monthly">Mensual</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="h-12 w-full rounded-2xl bg-emerald-400 text-slate-950 hover:bg-emerald-300">
            Crear Ronda
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}

function WalletConnection() {
  const [wallet, setWallet] = useState("");

  async function connectWallet() {
    const ethereum = (window as any).ethereum;

    if (!ethereum) {
      alert("MetaMask no está instalado");
      return;
    }

    const accounts = await ethereum.request({
      method: "eth_requestAccounts",
    });

    setWallet(accounts[0]);
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <Card className="border-white/10 bg-white/[0.04]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Wallet className="h-5 w-5 text-emerald-300" />
            Wallet Connection
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-slate-400">
            Conecta MetaMask para participar en rondas sobre Avalanche Fuji.
          </p>

          <Button onClick={connectWallet} className="w-full rounded-2xl bg-emerald-400 text-slate-950 hover:bg-emerald-300">
            {wallet ? "Wallet conectada" : "Conectar MetaMask"}
          </Button>

          {wallet && (
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-emerald-200">
              Dirección conectada:{" "}
              <span className="font-mono">
                {wallet.slice(0, 6)}...{wallet.slice(-4)}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}

export default function HomePage() {
  const [section, setSection] = useState("landing");

  return (
    <main className="min-h-screen bg-[#050816] text-slate-100">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-400 font-bold text-slate-950">
              R
            </div>
            <div>
              <p className="font-semibold text-white">Ronda</p>
              <p className="text-xs text-slate-400">Pasanaku on-chain</p>
            </div>
          </div>

          <div className="hidden gap-2 md:flex">
            <Button variant="ghost" onClick={() => setSection("landing")} className="text-slate-300 hover:text-white">
              <House className="mr-2 h-4 w-4" /> Inicio
            </Button>
            <Button variant="ghost" onClick={() => setSection("dashboard")} className="text-slate-300 hover:text-white">
              Dashboard
            </Button>
            <Button variant="ghost" onClick={() => setSection("create")} className="text-slate-300 hover:text-white">
              <Plus className="mr-2 h-4 w-4" /> Crear
            </Button>
            <Button onClick={() => setSection("wallet")} className="rounded-2xl bg-emerald-400 text-slate-950 hover:bg-emerald-300">
              <Wallet className="mr-2 h-4 w-4" /> Wallet
            </Button>
          </div>
        </div>
      </nav>

      {section === "landing" && <Landing />}
      {section === "dashboard" && <Dashboard />}
      {section === "create" && <CreateGroup />}
      {section === "wallet" && <WalletConnection />}
    </main>
  );
}