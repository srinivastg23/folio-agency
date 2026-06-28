export default function SectionLabel({ num, label }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center flex-shrink-0 overflow-hidden">
        <img src="/logo-symbol.png" alt="" className="w-full h-full object-contain p-1" />
      </div>
      <span className="text-sm text-gray-400">{num}</span>
      <span className="text-sm font-medium text-gray-600">{label}</span>
    </div>
  )
}
