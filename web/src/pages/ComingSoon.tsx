import { Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ComingSoonProps {
  title: string;
  phase?: string;
}

export default function ComingSoon({ title, phase }: ComingSoonProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 p-8 sm:p-12 text-center shadow-xs">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/40 mb-4">
        <Sparkles className="h-7 w-7" />
      </div>
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
        {phase
          ? `Mô-đun này đang được phát triển và dự kiến phát hành trong ${phase} theo lộ trình kế hoạch.`
          : "Trang bạn yêu cầu hiện không tồn tại hoặc đã được chuyển hướng."}
      </p>
      {phase && (
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200/60 dark:border-indigo-800/40 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
          <span>Lộ Trình: {phase}</span>
        </div>
      )}
      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-xs"
        >
          <span>Quay lại Tổng quan</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
