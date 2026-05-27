import { motion } from 'framer-motion';

export default function StatCard({ title, value, subtitle, icon: Icon, loading }) {
  if (loading) {
    return (
      <div className="glass-card p-6">
        <div className="skeleton mb-3 h-4 w-24" />
        <div className="skeleton mb-2 h-8 w-32" />
        <div className="skeleton h-3 w-20" />
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02, opacity: 1 }}
      className="glass-card-hover p-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-white/50">{title}</p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-white/40">{subtitle}</p>}
        </div>
        {Icon && (
          <div className="rounded-lg bg-accent/20 p-2.5">
            <Icon className="h-5 w-5 text-accent" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
