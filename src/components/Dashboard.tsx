import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Leaf,
  ArrowLeft,
  LayoutDashboard,
  Cloud,
  BarChart3,
  Settings,
  Bell,
  Droplets,
  Sun,
  Wind,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ChevronRight,
} from 'lucide-react'

interface DashboardProps {
  onBack: () => void
}

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Painel', active: true },
  { icon: Cloud, label: 'Clima' },
  { icon: BarChart3, label: 'Analises' },
  { icon: Droplets, label: 'Irrigacao' },
  { icon: Bell, label: 'Alertas' },
  { icon: Settings, label: 'Configuracoes' },
]

const weeklyData = [
  { day: 'Seg', value: 65 },
  { day: 'Ter', value: 80 },
  { day: 'Qua', value: 55 },
  { day: 'Qui', value: 90 },
  { day: 'Sex', value: 75 },
  { day: 'Sab', value: 85 },
  { day: 'Dom', value: 70 },
]

const alerts = [
  { type: 'success', message: 'Condicoes ideais para plantio de soja', time: 'Agora' },
  { type: 'warning', message: 'Previsao de chuva forte em 48h', time: '2h atras' },
  { type: 'success', message: 'Irrigacao automatica concluida', time: '5h atras' },
]

const crops = [
  { name: 'Soja', area: '450 ha', status: 'Saudavel', progress: 78 },
  { name: 'Milho', area: '320 ha', status: 'Atencao', progress: 45 },
  { name: 'Algodao', area: '180 ha', status: 'Saudavel', progress: 62 },
]

export default function Dashboard({ onBack }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('Painel')

  return (
    <div className="min-h-screen bg-[var(--background)] flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-64 bg-[var(--card)] border-r border-[var(--border)] p-4 hidden lg:flex flex-col"
      >
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-[var(--primary)] rounded-lg flex items-center justify-center">
            <Leaf className="w-5 h-5 text-[var(--primary-foreground)]" />
          </div>
          <span className="text-lg font-bold text-[var(--foreground)]">AgroInsight</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                activeTab === item.label
                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                  : 'text-[var(--secondary-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Back button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-2.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao site
        </button>
      </motion.aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-[var(--card)] border-b border-[var(--border)] flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="lg:hidden p-2 text-[var(--foreground)]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-[var(--foreground)]">
                Painel de Controle
              </h1>
              <p className="text-xs text-[var(--muted-foreground)]">
                Fazenda Sao Joao - Ultima atualizacao: agora
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-[var(--secondary-foreground)] hover:text-[var(--foreground)]">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--primary)] rounded-full" />
            </button>
            <div className="w-8 h-8 bg-[var(--primary)] rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-[var(--primary-foreground)]">JF</span>
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Weather strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-[var(--primary)]/20 to-[var(--primary)]/5 border border-[var(--primary)]/20 rounded-xl p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Sun className="w-10 h-10 text-yellow-500" />
                  <div>
                    <p className="text-2xl font-bold text-[var(--foreground)]">28°C</p>
                    <p className="text-sm text-[var(--secondary-foreground)]">Parcialmente nublado</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-400" />
                    <span className="text-[var(--secondary-foreground)]">Umidade: 65%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="w-4 h-4 text-[var(--secondary-foreground)]" />
                    <span className="text-[var(--secondary-foreground)]">Vento: 12 km/h</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Produtividade', value: '+32%', trend: 'up', color: 'text-[var(--primary)]' },
                { label: 'Area Plantada', value: '950 ha', trend: 'neutral', color: 'text-[var(--foreground)]' },
                { label: 'Economia', value: 'R$ 125k', trend: 'up', color: 'text-[var(--primary)]' },
                { label: 'Alertas Ativos', value: '3', trend: 'warning', color: 'text-yellow-500' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4"
                >
                  <p className="text-sm text-[var(--muted-foreground)]">{stat.label}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    {stat.trend === 'up' && <TrendingUp className="w-4 h-4 text-[var(--primary)]" />}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-2 bg-[var(--card)] border border-[var(--border)] rounded-xl p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-[var(--foreground)]">
                    Producao Semanal
                  </h2>
                  <span className="text-sm text-[var(--primary)]">+18% vs semana anterior</span>
                </div>
                <div className="flex items-end justify-between h-48 gap-3">
                  {weeklyData.map((item, index) => (
                    <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${item.value}%` }}
                        transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                        className="w-full bg-[var(--primary)] rounded-t-md"
                      />
                      <span className="text-xs text-[var(--muted-foreground)]">{item.day}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Alerts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6"
              >
                <h2 className="text-lg font-semibold text-[var(--foreground)] mb-4">
                  Alertas Recentes
                </h2>
                <div className="space-y-3">
                  {alerts.map((alert, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-[var(--secondary)] rounded-lg"
                    >
                      {alert.type === 'success' ? (
                        <CheckCircle className="w-5 h-5 text-[var(--primary)] flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-[var(--foreground)]">{alert.message}</p>
                        <p className="text-xs text-[var(--muted-foreground)] mt-1">{alert.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Crops table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden"
            >
              <div className="p-6 border-b border-[var(--border)]">
                <h2 className="text-lg font-semibold text-[var(--foreground)]">
                  Culturas Ativas
                </h2>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {crops.map((crop) => (
                  <div
                    key={crop.name}
                    className="flex items-center justify-between p-4 hover:bg-[var(--secondary)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[var(--primary)]/10 rounded-lg flex items-center justify-center">
                        <Leaf className="w-5 h-5 text-[var(--primary)]" />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--foreground)]">{crop.name}</p>
                        <p className="text-sm text-[var(--muted-foreground)]">{crop.area}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="hidden sm:block">
                        <div className="w-32 h-2 bg-[var(--secondary)] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[var(--primary)] rounded-full"
                            style={{ width: `${crop.progress}%` }}
                          />
                        </div>
                        <p className="text-xs text-[var(--muted-foreground)] mt-1">
                          {crop.progress}% do ciclo
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          crop.status === 'Saudavel'
                            ? 'bg-[var(--primary)]/10 text-[var(--primary)]'
                            : 'bg-yellow-500/10 text-yellow-500'
                        }`}
                      >
                        {crop.status}
                      </span>
                      <ChevronRight className="w-5 h-5 text-[var(--muted-foreground)]" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
